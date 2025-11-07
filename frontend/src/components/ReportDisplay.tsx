import React from "react";
import { type RobotPosition } from "../types";
import "./ReportDisplay.css";

interface ReportDisplayProps {
  position: RobotPosition | null;
  reportMessage: string;
}

export const ReportDisplay: React.FC<ReportDisplayProps> = ({
  position,
  reportMessage,
}) => {
  if (!position) {
    return (
      <div className="report-display report-empty">
        <h3>Robot not placed. Click a cell to place robot.</h3>
      </div>
    );
  }

  if (!reportMessage) {
    return (
      <div className="report-display report-hidden" aria-hidden="true"></div>
    );
  }

  return <div className="report-display report-active">{reportMessage}</div>;
};
