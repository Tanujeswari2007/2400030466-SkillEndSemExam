import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegistrationForm from "./RegistrationForm";
function App() {
  const [isRegistered, setIsRegistered] = useState(false);
  return (
    <div className="app-container">
      <h1>Student Portal</h1>
      {isRegistered ? (
        <LoginForm />
      ) : (
        <RegistrationForm onRegister={() => setIsRegistered(true)} />
      )}
    </div>
  );
}
export default App;