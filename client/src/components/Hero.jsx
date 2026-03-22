import { Link } from "react-router-dom";
// import hero from "../assets/hero.png";
import { useAuth } from "../context/authContext";

const Hero = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section>
      <div>
        <div>
          <h1>
            Swift Chat: Instant Connections, Effortless Conversations
          </h1>

          <p>
            Connect Seamlessly, Chat Effortlessly: Elevate Your Messaging
            Experience with Our Intuitive Chat Application!
          </p>

          {!isAuthenticated && (
            <Link to="/login">Login</Link>
          )}

          {isAuthenticated && (
            <Link to="/chathome">Chat Home</Link>
          )}

          {!isAuthenticated && (
            <Link to="/register">Register</Link>
          )}
        </div>

        {/* <div>
          <img src={hero} alt="hero" width="400" />
        </div> */}
      </div>
    </section>
  );
};

export default Hero;