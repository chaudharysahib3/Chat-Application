export default function Avatar({ username, userId, isOnline, avatarLink }) {
  const colors = [
    "#90CDF4",
    "#F56565",
    "#D6BCFA",
    "#BC85E0",
    "#7F9CF5",
    "#F6AD55",
    "#F687B3",
    "#68D391",
    "#FBBF24",
    "#4299E1",
  ];

  const userIdBase10 = parseInt(userId.substring(10), 16);
  const colorIndex = userIdBase10 % colors.length;
  const color = colors[colorIndex];

  const squircleStyles = {
    "--squircle-bg-color": color,
  };

  return (
    <div className="squircle relative" style={squircleStyles}>
      <div
        className="squircle__inline"
        style={{ textShadow: "0.4px 0.4px 1px gray" }}
      >
        {username && avatarLink ? (
          <img
            src={avatarLink}
            alt={username}
            style={{ height: "40px" }}
          />
        ) : (
          <span>{username?.[0]}</span>
        )}
      </div>

      <style>
        {`
        .squircle {
          --squircle-size: 44px;
          --squircle-radii: 50% / 10%;

          aspect-ratio: 1;
          display: grid;
          grid-template-columns: 1fr;
          width: var(--squircle-size);
        }

        .squircle::before,
        .squircle::after {
          align-self: center;
          background-color: var(--squircle-bg-color, #6B8AFD);
          content: "";
          grid-column: 1;
          grid-row: 1;
          justify-self: center;
        }

        .squircle::before,
        .squircle::after {
          border-radius: var(--squircle-radii);
          height: 115%;
          width: 100%;
        }

        .squircle::after {
          transform: rotate(90deg);
        }

        .squircle__inline {
          border-radius: 7%;
          display: grid;
          inset-block: 5%;
          inset-inline: 5%;
          place-content: center;
          position: absolute;
          z-index: 1;
          color: white;
          font-weight: bold;
        }
        `}
      </style>
    </div>
  );
}
