import React from "react";
import './ActivityIndicator.css';

export type ActivityStatus = "idle" | "loading" | "error" | "empty";

interface ActivityIndicatorProps {
  status: ActivityStatus;

  /** Children rendered when status = "idle" */
  children?: React.ReactNode;

  /** Optional loading message or custom loader */
  loading?: React.ReactNode;

  /** Empty state message or custom element */
  empty?: React.ReactNode;

  /** Error message or custom element */
  error?: React.ReactNode;
}

export const ActivityIndicator: React.FC<ActivityIndicatorProps> = ({
  status,
  children,
  loading,
  empty,
  error,
}) => {
  switch (status) {
    case "loading":
      return (
        <div className="activity-indicator activity-loading">
          {loading ?? <span>Loading...</span>}
        </div>
      );
    case "error":
      return (
        <div className="activity-indicator activity-error">
          {error ?? <span>Something went wrong.</span>}
        </div>
      );
    case "empty":
      return (
        <div className="activity-indicator activity-empty">
          {empty ?? <span>No data available.</span>}
        </div>
      );
    case "idle":
      return <>{children}</>;
    default:
      return null;
  }
};