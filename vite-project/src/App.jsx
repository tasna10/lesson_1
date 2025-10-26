import React from "react";
import MatchList from "./components/MatchList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Soccer Matches</h1>
      <MatchList />
    </div>
  );
}

export default App;