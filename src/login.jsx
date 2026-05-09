import React from "react";

function LoginButton({ isLoggedIn }) {
  return (
    <div>
      <h1>Welcome to the Website</h1>

      {isLoggedIn ? (
        <button>Logout</button>
      ) : (
        <button>Login</button>
      )}
    </div>
  );
}

export default LoginButton;