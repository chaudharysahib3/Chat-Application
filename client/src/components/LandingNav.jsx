import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";

const LandingNav = () => {
  const { isAuthenticated } = useAuth();

  return (
    <nav>
      <div>
        <div>
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            alt="Swift Logo"
            width="40"
          />
          <span>Swift-Chat</span>
        </div>

        <div>
          <Link to={isAuthenticated ? "/chathome" : "/login"}>
            {isAuthenticated ? "Home" : "Login"}
          </Link>

          <Link to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default LandingNav;
