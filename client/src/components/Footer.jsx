import React from "react";

const Footer = () => {
  return (
    <footer>
      <div>
        <div>
          <a>
            <img
              src="https://flowbite.com/docs/images/logo.svg"
              alt="Swift Logo"
              width="40"
            />
            <span>SwiftChat</span>
          </a>

          <ul>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Licensing</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        <hr />

        <span>
          © 2023 <a href="#">SwiftChat</a>. All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;