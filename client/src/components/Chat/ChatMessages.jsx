import React, { useEffect, useRef } from "react";

const ChatMessages = ({ messages, userDetails, selectedUserId }) => {
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    const container = messagesContainerRef.current;

    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <div ref={messagesContainerRef}>
      {selectedUserId && (
        <div>
          {messages.map((message) => (
            <div
              key={message._id}
              style={{
                textAlign:
                  message.sender === userDetails._id ? "right" : "left",
                margin: "8px 0",
              }}
            >
              <span>{message.text}</span>
            </div>
          ))}
        </div>
      )}

      {selectedUserId && messages.length === 0 && (
        <div>Start a conversation</div>
      )}
    </div>
  );
};

export default ChatMessages;