import { useState, useEffect } from "react";
import { Tabletop } from "./components/Tabletop";
import { ControlPanel } from "./components/ControlPanel";
import { ReportDisplay } from "./components/ReportDisplay";
import { type RobotPosition, Direction } from "./types";
import {
  move,
  rotateLeft,
  rotateRight,
  isValidPosition,
} from "./logic/robotLogic";
import { robotApi } from "./api/robotApi";
import "./App.css";

function App() {
  const [robotPosition, setRobotPosition] = useState<RobotPosition | null>(
    null
  );
  const [reportMessage, setReportMessage] = useState<string>("");

  // Load position from backend on mount
  useEffect(() => {
    loadCurrentPosition();
  }, []);

  // Setup keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!robotPosition) return;

      switch (e.key) {
        case "ArrowUp":
          e.preventDefault();
          handleMove();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handleLeft();
          break;
        case "ArrowRight":
          e.preventDefault();
          handleRight();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [robotPosition]);

  const loadCurrentPosition = async () => {
    try {
      const position = await robotApi.getCurrentPosition();
      if (position) {
        setRobotPosition(position);
      }
    } catch (error) {
      console.error("Failed to load position:", error);
    }
  };

  const updatePosition = async (newPosition: RobotPosition) => {
    try {
      await robotApi.updatePosition(newPosition);
      setRobotPosition(newPosition);
    } catch (error) {
      console.error("Failed to update position:", error);
      alert("Failed to update position on server");
    }
  };

  const handleCellClick = (x: number, y: number) => {
    // Clicking on tabletop places robot facing NORTH
    if (!isValidPosition(x, y)) {
      return;
    }

    const newPosition: RobotPosition = {
      x,
      y,
      facing: Direction.NORTH,
    };

    updatePosition(newPosition);
    setReportMessage("");
  };

  const handleMove = () => {
    if (!robotPosition) return;

    const newPosition = move(robotPosition);
    if (newPosition) {
      updatePosition(newPosition);
      setReportMessage("");
    } else {
      console.log("Move ignored, Roboto would fall off tabletop");
    }
  };

  const handleLeft = () => {
    if (!robotPosition) return;

    const newPosition = rotateLeft(robotPosition);
    updatePosition(newPosition);
    setReportMessage("");
  };

  const handleRight = () => {
    if (!robotPosition) return;

    const newPosition = rotateRight(robotPosition);
    updatePosition(newPosition);
    setReportMessage("");
  };

  const handleReport = () => {
    if (!robotPosition) {
      setReportMessage("Robot not placed");
      setTimeout(() => setReportMessage(""), 3000);
      return;
    }

    const message = `Output: ${robotPosition.x},${robotPosition.y},${robotPosition.facing}`;
    setReportMessage(message);
    console.log(message);

    // Auto-hide after 5 seconds
    setTimeout(() => setReportMessage(""), 5000);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Toy Robot Simulator v2</h1>
      </header>

      <main className="app-main">
        <div className="main-panel">
          <ReportDisplay
            position={robotPosition}
            reportMessage={reportMessage}
          />
          <Tabletop
            robotPosition={robotPosition}
            onCellClick={handleCellClick}
          />
        </div>

        <div className="control-panel">
          <ControlPanel
            onMove={handleMove}
            onLeft={handleLeft}
            onRight={handleRight}
            onReport={handleReport}
            disabled={!robotPosition}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
