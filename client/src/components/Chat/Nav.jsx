import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/authContext";

const Nav = () => {
  const { logout, isAuthenticated } = useAuth();
  const [isMobile, setIsMobile] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated]);

  return (
    <>
      <button onClick={() => setIsMobile(!isMobile)}>
        Toggle Menu
      </button>

      {isMobile && (
        <header>
          <Link to="/">
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              alt="Swift Logo"
              width="40"
            />
            <span>Swift</span>
          </Link>

          <nav>
            <div>
              <Link to="/profile">Profile</Link>
              <Link to="/chathome">Chats</Link>
            </div>

            <div>
              <button onClick={logout}>Logout</button>
            </div>
          </nav>
        </header>
      )}
    </>
  );
};

export default Nav;