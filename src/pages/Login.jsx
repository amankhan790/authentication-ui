import React from "react";
import { Link } from "react-router";

const Login = ({ formData, handleInputChange, handleOnSubmit }) => {
  return (
    <div className="container">
      <h2>Login</h2>
      <form onSubmit={handleOnSubmit}>
        <input
          type="email"
          placeholder="Email"
          name="email"
          required
          onChange={handleInputChange}
        />
        <input
          type="password"
          placeholder="Password"
          name="password"
          required
          onChange={handleInputChange}
        />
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
