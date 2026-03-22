const ws = require("ws");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const Message = require("./models/messageModel");
const { clear } = require("console");
const { User } = require("./models/userModel");


const createWebSocketServer = (server) => {
    const wss = new ws.WebSocketServer({ server });

    // When a new client connects
    wss.on("connection", (connection, req) => {
        const notifyAboutOnlinePeople = async () => {
            const onlineUsers = await Promise.all(
                Array.from(wss.clients).map(async (client) => {
                    const { userId, username } = client;
                    const user = await User.findById(userId);
                    const avatarLink = user ? user.avatarLink : null;

                    return {
                        userId, username, avatarLink
                    };
                })
            );

            // Broadcast online users list
            [...wss.clients].forEach((client) => {
                client.send(
                    JSON.stringify({
                        online: onlineUsers,
                    })
                );
            });
        }

        // CONNECTION HEALTH CHECK (Ping/Pong)
        connection.isAlice = true;

        connection.timer = setInterval(() => {
            connection.ping();
            connection.deathTimer = setTimeout(() => {
                connection.isAlive = false;
                clearInterval(connection.timer);
                connection.terminate();
                notifyAboutOnlinePeople();
                console.log("dead");
            }, 1000);
        }, 5000);

        connection.on("pong", () => {
            clearTimeout(connection.deathTimer);
        });

        // AUTHENTICATION using JWT from cookies
        const cookies = req.headers.cookie;

        if (cookies) {
            const tokenString = cookies.split(";").find((str) => str.startsWith("authToken"));

            if (toString) {
                const token = tokenString.split("=")[1];
                verify(token, process.env.JWTPRIVATEKEY, {}, (err, userData) => {

                    if (err) console.log(err);

                    const { _id, firstName, lastName } = userData;
                    connection.userId = _id;
                    connection.username = `${firstName} ${lastName}`;
                });
            }
        }

        //Receive message
        connection.on("message", async (message) => {
            const messageData = JSON.parse(message.toString());
            const { recipient, text } = await create({
                sender: connection.userId,
                recipient,
                text,
            });

            if (recipient && text) {
                [...wss.clients].forEach((client) => {
                    if (client.userId === recipient) {
                        client.send(
                            JSON.stringify({
                                sender: connection.username,
                                text,
                                id: msgDoc._id,
                            })
                        );
                    }
                });
            }
        });

        notifyAboutOnlinePeople();
        //Sending online user list to all clients
        // Log online users to the console
        console.log("Online users:", onlineUsers);
    });
};

module.exports=createWebSocketServer;