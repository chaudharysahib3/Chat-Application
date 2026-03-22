import React, { useEffect, useState } from "react";
import { useProfile } from "../context/profileContext";
import axios from "axios";
import ChatMessages from "../components/Chat/ChatMessages";
import MessageInputForm from "../components/Chat/MessageInputForm";
import Nav from "../components/Chat/Nav";
import OnlineUsersList from "../components/Chat/OnlineUserList";
import TopBar from "../components/Chat/TopBar";
import { socketUrl } from "../apiConfig";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";

const ChatHome = () => {
  const [ws, setWs] = useState(null);
  const [onlinePeople, setOnlinePeople] = useState({});
  const [offlinePeople, setOfflinePeople] = useState({});
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  const { userDetails } = useProfile();
  const { isAuthenticated, checkAuth } = useAuth();
  const navigate = useNavigate();

  const connectToWebSocket = () => {
    const socket = new WebSocket(socketUrl);
    socket.addEventListener("message", handleMessage);
    setWs(socket);
  };

  useEffect(() => {
    connectToWebSocket();
  }, []);

  const handleMessage = (ev) => {
    const messageData = JSON.parse(ev.data);

    if ("online" in messageData) {
      showOnlinePeople(messageData.online);
    } else if ("text" in messageData) {
      setMessages((prev) => [...prev, messageData]);
    }
  };

  const showOnlinePeople = (peopleArray) => {
    const people = {};

    peopleArray.forEach(({ userId, username, avatarLink }) => {
      if (userId !== userDetails?._id) {
        people[userId] = { username, avatarLink };
      }
    });

    setOnlinePeople(people);
  };

  const sendMessage = (ev) => {
    ev.preventDefault();

    ws.send(
      JSON.stringify({
        text: newMessage,
        recipient: selectedUserId,
      })
    );

    setMessages((prev) => [
      ...prev,
      {
        text: newMessage,
        sender: userDetails._id,
        recipient: selectedUserId,
        _id: Date.now(),
      },
    ]);

    setNewMessage("");
  };

  useEffect(() => {
    if (selectedUserId) {
      axios
        .get(`/api/user/messages/${selectedUserId}`)
        .then((res) => setMessages(res.data));
    }
  }, [selectedUserId]);

  useEffect(() => {
    checkAuth();
    if (!isAuthenticated) {
      navigate("/");
    }
  }, []);

  return (
    <div>
      <Nav />

      <OnlineUsersList
        onlinePeople={onlinePeople}
        offlinePeople={offlinePeople}
        selectedUserId={selectedUserId}
        setSelectedUserId={setSelectedUserId}
      />

      <section>
        {selectedUserId && (
          <TopBar
            selectedUserId={selectedUserId}
            setSelectedUserId={setSelectedUserId}
            offlinePeople={offlinePeople}
            onlinePeople={onlinePeople}
          />
        )}

        <ChatMessages
          messages={messages}
          userDetails={userDetails}
          selectedUserId={selectedUserId}
        />

        <MessageInputForm
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessage}
          selectedUserId={selectedUserId}
        />
      </section>
    </div>
  );
};

export default ChatHome;