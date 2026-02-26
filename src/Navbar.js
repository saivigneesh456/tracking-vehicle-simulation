import React, { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setIsLoggedIn(true);
      setUserName(user.name);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload(); // redirect to login
  };

  return (
    <div className="navbar">
      {/* LEFT SIDE */}
      <div className="navbar-left">
        <div className="logo">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/368px-Google_2015_logo.svg.png"
            alt="Logo"
            className="logo-image"
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-right">
        {isLoggedIn && (
          <div className="user-section">
            <span className="username">Hi, {userName}</span>
            <button className="logout-button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
