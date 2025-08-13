import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css"; // Don't forget this!

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <h1>Welcome to Hangman</h1>
      <p>Test your word-guessing skills. Click below to start!</p>
      <button onClick={() => navigate("/hangmangame")}>Start Game</button>
    </div>
  );
};

export default Dashboard;
