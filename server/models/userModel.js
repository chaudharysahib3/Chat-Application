const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const joi = require("joi");
const passwordComplexity = require("joi-password-complexity");

const userSchema = new mongoose.Schema(
    {
        firstName: { type: String, require: true },
        lastName: { type: String, require: true },
        email: { type: String, require: true },
        password: { type: String, require: true },
        verified: { type: Boolean, default: false },
        verificationLinkSent: { type: Boolean, default: false },
        avatarLink: { type: String }
    },
    // { timestamps: true }
);

userSchema.methods.generateAuthToken = function () {
    const token = jwt.sign(
        {
            _id: this._id,
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
        },
        process.env.JWTPRIVATEKEY,
        { expiresIn: "7d" }
    );
    return token;
}

const User = mongoose.model("user", userSchema);

const validateRegister = (data) => {
    const schema = joi.object({
        fisrtName: joi.string().required().label("First Name"),
        lastName: joi.string().required().label("Last Name"),
        email: joi.string().email().required().label("Email"),
        password: passwordComplexity().required().label("Password")
    });
    return schema.validate(data);
};

const validateLogin = (data) => {
    const schema = joi.object({
        email: joi.string().email().required().label("Email"),
        password: passwordComplexity().required().label("Password")
    });
    return schema.validate(data);
};

module.exports = {User, validateRegister, validateLogin};