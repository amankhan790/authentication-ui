import React from "react";
import { Link } from "react-router";

const SignUp = ({ handleInputChange, handleOnSubmit }) => {
  return (
    <div>
      <div className="container">
        <h2>Sign Up</h2>
        <form onSubmit={handleOnSubmit}>
          <input
            type="text"
            placeholder="Username"
            name="username"
            required
            onChange={handleInputChange}
          />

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
