const bcrypt = require('bcrypt');
const { User, validateRegister } = require("../models/userModel");
const { Token } = require("../models/tokenModel.js");
const sendEmail = require("../utils/sendEmail.js");
const crypto = require("crypto");

const registerController = async (req, res) => {
    try {
        const { error } = validateRegister(req.body);

        if (error) {
            return res.status(400).send({
                message: error.details[0].message
            });
        }

        let user = await User.findOne({ email: req.body.email });

        if (user && user.verified) {
            return res.status(409).send({ message: "User with given email already exists" });
        }

        if (user && user.verificationLinkSent) {
            return res.send({ message: "A verification link has been already sent to your mail" })
        }

        const hashPassword = await bcrypt.hash(req.body.password, 10);
        user = await new User({
            ...req.body,
            password: hashPassword
        }).save();

        //Generate a verification token and send an email
        const token = await new Token({
            userId: user._id,
            token: crypto.randomByte(16).toString("hex"),
            createdAt: Date.now(),
            expiredAt: Date.Now + 3600000,
        }).save();

        const url = `${process.env.Base_URL}/users/${user._id}/verify`;
        await sendEmail(user.email, "Verify Email", url);

        user.verificationLinkSent = true;
        await user.save();

        res.status(201).send({
            message: `Verification Email Sent to ${user.email}`
        });
    } catch (error) {
        console.error("Error in registerController:", error);
        res.status(500).send({ message: "Internal Server Error" });
    }
}
module.exports=registerController;