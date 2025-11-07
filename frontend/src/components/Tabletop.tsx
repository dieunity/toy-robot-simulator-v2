import React from "react";
import { TABLE_SIZE, type RobotPosition } from "../types";
import "./Tabletop.css";

interface TabletopProps {
  robotPosition: RobotPosition | null;
  onCellClick: (x: number, y: number) => void;
}

export const Tabletop: React.FC<TabletopProps> = ({
  robotPosition,
  onCellClick,
}) => {
  const cells = Array.from({ length: TABLE_SIZE * TABLE_SIZE }, (_, index) => {
    const x = index % TABLE_SIZE;
    const y = Math.floor(index / TABLE_SIZE);
    return { x, y, index };
  });

  return (
    <div className="tabletop-container">
      <div className="tabletop">
        {cells.map(({ x, y, index }) => {
          const isRobotHere = robotPosition?.x === x && robotPosition?.y === y;

          return (
            <div
              key={index}
              className={`tabletop-cell`}
              onClick={() => onCellClick(x, y)}
              data-coord={`${x},${y}`}
            >
              {isRobotHere && (
                <div
                  className={`robot robot-${robotPosition.facing.toLowerCase()}`}
                >
                  <span className="robot-icon">🤖</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="tabletop-info">Origin (0,0) at bottom-left</div>
    </div>
  );
};
