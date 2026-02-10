import React from 'react'
import { Link } from 'react-router';


const Login = () => {
  return (
    <div className="container">
      <h2>Login</h2>
      <form>
        <input type="email" placeholder="Email" required/>
        <input type="password" placeholder="Password" required />
        <button className="loginBtn" type="submit">Login</button>
      </form>
      <p>
        Don't have an account ?<br />
        <Link to="/signup">Sign Up</Link>
      </p>
    </div>
  );
}

export default Login