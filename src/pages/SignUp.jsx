import React from "react";
import { Link } from "react-router";

const SignUp = () => {
  return (
    <div>
      <div className="container">
        <h2>Sign Up</h2>
        <form>
          <input type="text" placeholder="Username" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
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
