// src/Login.js
import React, { useState } from "react";
import { STATIC_USER } from "./auth";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email === STATIC_USER.email &&
      password === STATIC_USER.password
    ) {
      localStorage.setItem("user", JSON.stringify(STATIC_USER));
      onLogin();
    } else {
      setError("❌ Invalid email or password");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.overlay}>
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2 style={{ marginBottom: "20px" }}>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.button}>
            Login
          </button>

          <p style={styles.hint}>
            Demo: admin@gmail.com / admin123
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    height: "100vh",
    backgroundImage:
      "url('https://static.vecteezy.com/system/resources/thumbnails/070/677/733/small/augmented-reality-navigation-display-in-car-driver-using-interactive-hud-system-for-route-guidance-photo.jpeg')",
    backgroundSize: "cover",
    backgroundPosition: "center"
  },
  overlay: {
    height: "100%",
    background: "rgba(0,0,0,0.55)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(10px)",
    padding: "35px",
    width: "320px",
    borderRadius: "12px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
    color: "#fff",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    borderRadius: "6px",
    border: "none",
    outline: "none"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#1a73e8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  error: {
    color: "#ff6b6b",
    marginBottom: "10px"
  },
  hint: {
    marginTop: "12px",
    fontSize: "12px",
    opacity: 0.8
  }
};

export default Login;
