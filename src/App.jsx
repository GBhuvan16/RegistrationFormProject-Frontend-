import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    //alert("Successfully registered 😊");
     try {
      const response = await fetch("http://localhost:8080/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userName: email, password: password }),
      });

      if (response.ok) {
        alert("Successfully registered 😊");
        setEmail("");
        setPassword("");
      } else {
        alert("User Already exits😒 ");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong 😢");
    }
  
  };

  return (
    <div className="container">
      <h2>Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email :</label>
          <input
            type="email"
            placeholder="Enter Gmail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="forgot-password">
          <a href="https://mail.google.com/mail/u/0/#inbox" > Forgot Password?</a>
        </div>

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App
