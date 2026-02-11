import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = ({ formData, handleInputChange, handleLoginSubmit }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleLoginSubmit}>
        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          required
          onChange={handleInputChange}
        />
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          name="password"
          value={formData.password}
          required
          onChange={handleInputChange}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="showPassBtn"
        >
          {showPassword ? "Hide" : "Show"}
        </button>
        <button className="forgetPass showPassBtn">Forget Password</button>
        <button className="loginBtn" type="submit">
          Login
        </button>
      </form>
      <p>
        Don't have an account ?<br />
        <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
};

export default Login;
