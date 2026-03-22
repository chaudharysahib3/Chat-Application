import React from "react";
import Avatar from "./Avatar";

const Contact = ({
  userId,
  username,
  selectedUserId,
  setSelectedUserId,
  isOnline,
  avatarLink,
}) => {
  return (
    <li
      onClick={() => {
        setSelectedUserId(userId);
        console.log(userId);
      }}
    >
      <Avatar
        userId={userId}
        username={username}
        isOnline={isOnline}
        avatarLink={avatarLink}
      />

      <span>{username}</span>

      {isOnline && <span>Active</span>}
    </li>
  );
};

export default Contact;