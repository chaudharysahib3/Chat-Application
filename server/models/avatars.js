const mongoose = require("mongoose");

const avatarSchema = new mongoose.Schema(
    {
      link:{ type:String, require:true, default: "https://i.imgur.com/qGsYvAK.png"
      },
    },
    { timestamps: true }
);

const Avatar = mongoose.model("Avatar", avatarSchema);
module.exports = Avatar;