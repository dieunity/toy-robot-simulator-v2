import React from "react";
import "./ControlPanel.css";

interface ControlPanelProps {
  onMove: () => void;
  onLeft: () => void;
  onRight: () => void;
  onReport: () => void;
  disabled: boolean;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  onMove,
  onLeft,
  onRight,
  onReport,
  disabled,
}) => {
  return (
    <div className="control-panel">
      <div className="movement-controls">
        <button onClick={onLeft} disabled={disabled} className="btn btn-left">
          LEFT
        </button>
        <button onClick={onMove} disabled={disabled} className="btn btn-move">
          MOVE
        </button>
        <button onClick={onRight} disabled={disabled} className="btn btn-right">
          RIGHT
        </button>
      </div>
      <div className="report-controls">
        <button
          onClick={onReport}
          disabled={disabled}
          className="btn btn-report"
        >
          REPORT
        </button>
      </div>
      <div className="keyboard-hint">Keyboard: ← LEFT | ↑ MOVE | → RIGHT</div>
    </div>
  );
};
