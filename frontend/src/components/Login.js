import React, { useState } from "react";

import axios from "axios";

import "../styles/Login.css";

function Login({ setIsLoggedIn }) {
  const [user_name, setUserName] = useState("");

  const [pass_word, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/auth/login",

        {
          user_name,
          pass_word,
        },
      );

      localStorage.setItem("isLoggedIn", "true");

      setIsLoggedIn(true);

      alert(response.data.message);
    } catch (error) {
      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Server Error");
      }
    }
  };

  return (
    <div className="login-page">
      {/* RIGHT SECTION */}

      <div className="login-right">
        <div className="login-card">
          <h2>Welcome back!</h2>

          <p>Please enter your details.</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Username</label>

              <input
                type="text"
                value={user_name}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                value={pass_word}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit">Log in</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
