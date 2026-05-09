import React from "react";
import LoginButton from "./login";

function App() {
  return (
    <div>
      
      <LoginButton isLoggedIn={true} />

      <LoginButton isLoggedIn={false} />
    </div>
  );
}

export default App;