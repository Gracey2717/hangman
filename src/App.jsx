// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import HangmanGame from "./HangmanGame";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hangmangame" element={<HangmanGame />} />
    </Routes>
  );
}

export default App;
