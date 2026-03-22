import React from "react";

const MessageInputForm = ({
  selectedUserId,
  newMessage,
  setNewMessage,
  sendMessage,
}) => {
  return (
    <>
      {selectedUserId && (
        <form onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Your Message"
            value={newMessage}
            onChange={(ev) => setNewMessage(ev.target.value)}
            required
          />

          <button type="submit">Send</button>
        </form>
      )}
    </>
  );
};

export default MessageInputForm;
