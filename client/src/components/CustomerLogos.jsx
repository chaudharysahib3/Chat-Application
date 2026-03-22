import React from "react";

const CustomerLogos = () => {
  const logos = [
    "https://logo.clearbit.com/google.com",
    "https://logo.clearbit.com/amazon.com",
    "https://logo.clearbit.com/netflix.com",
    "https://logo.clearbit.com/spotify.com",
    "https://logo.clearbit.com/slack.com",
    "https://logo.clearbit.com/microsoft.com"
  ];

  return (
    <section>
      <h2>Trusted by companies worldwide</h2>

      <div>
        {logos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            alt="company logo"
            width="80"
          />
        ))}
      </div>
    </section>
  );
};

export default CustomerLogos;