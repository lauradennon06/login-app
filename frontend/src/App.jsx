import React, { useState } from "react";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import "./App.css";

function App() {
  const [isSignUp, setIsSignUp] = useState(true);

  return (
    <div className="container">
      {isSignUp ? (
        <SignUp onToggle={() => setIsSignUp(false)} />
      ) : (
        <SignIn onToggle={() => setIsSignUp(true)} />
      )}
    </div>
  );
}

export default App;
