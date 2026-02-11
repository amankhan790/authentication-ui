import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignUp = ({ formData, handleInputChange, handleSignupSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <div className="container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignupSubmit}>
          <input
            type="text"
            placeholder="Username"
            name="username"
            required
            value={FormData.username}
            onChange={handleInputChange}
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            required
            value={FormData.email}
            onChange={handleInputChange}
          />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            name="password"
            required
            value={formData.password}
            onChange={handleInputChange}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="showPassBtn"
          >
            {showPassword ? "Hide" : "Show"}
          </button>
          <button
            className="loginBtn"
            type="submit"
            disabled={!formData.email || !formData.password}
          >
            Sign Up
          </button>
        </form>
        <p>
          Allready have an account ?<br />
          <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
