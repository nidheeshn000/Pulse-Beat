import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import BackButton from "../components/BackButton";

const Login = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    username: "",
    password: "",
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("loggedIn");

    if (isLoggedIn) {
      navigate("/");
    }
  }, []);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {
    if (
      userData.username === "admin" &&
      userData.password === "1234"
    ) {
      localStorage.setItem("loggedIn", "true");

      navigate("/");
    } else {
      alert("Invalid Username or Password");
    }
  };

  return (
    <div className="login-page">
      <BackButton />

      <div className="login-card">
        <h1>PulseBeat 🎵</h1>

        <p className="login-subtitle">
          Feel the rhythm. Stream the vibe.
        </p>

        <input
          type="text"
          name="username"
          placeholder="Username"
          value={userData.username}
          onChange={handleChange}
          className="login-input"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={userData.password}
          onChange={handleChange}
          className="login-input"
        />

        <button onClick={handleLogin} className="login-btn">
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;