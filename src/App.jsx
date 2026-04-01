import TrafficLight from "./TrafficLight"
import './App.css'

function App() {
  const trafficModes = ["red", "yellow", "green"];

  return (
    <div className="app">
      <h2>Reusable Status Indicator</h2>
      <TrafficLight modes={trafficModes} />
    </div>
  );
}

export default App;