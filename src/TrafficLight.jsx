import React, { useState } from "react";
import "./App.css";

// Reusable TrafficLight Component
function TrafficLight({ modes }) {
  const [currentMode, setCurrentMode] = useState(modes[0]);

  const nextMode = () => {
    const currentIndex = modes.indexOf(currentMode);
    const nextIndex = (currentIndex + 1) % modes.length;
    setCurrentMode(modes[nextIndex]);
  };

  return (
    <div className="traffic-box">
      <p>
        <b>Current Mode: {currentMode}</b>
      </p>
      <button onClick={nextMode}>Next Mode</button>
    </div>
  );
}

export default TrafficLight;