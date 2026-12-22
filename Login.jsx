import React from "react";

function Login() {
  return (
    <div>
      <h2>Login Page</h2>

      <form>
        <label>Username:</label>
        <input type="text" placeholder="Enter username" />
        <br /><br />

        <label>Password:</label>
        <input type="password" placeholder="Enter password" />
        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
