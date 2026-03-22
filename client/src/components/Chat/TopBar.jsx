import React from "react";

const TopBar = ({
  setSelectedUserId,
  selectedUserId,
  offlinePeople,
  onlinePeople,
}) => {
  return (
    <div>
      <button onClick={() => setSelectedUserId(null)}>Back</button>

      {onlinePeople[selectedUserId] ? (
        <div>
          <span>{onlinePeople[selectedUserId].username}</span>
          <span> (Online)</span>
        </div>
      ) : (
        <div>
          <span>{offlinePeople[selectedUserId]?.firstName}</span>
          <span> (Offline)</span>
        </div>
      )}
    </div>
  );
};

export default TopBar;