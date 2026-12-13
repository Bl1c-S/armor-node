import React from "react";

export const LoadingCrutch = () => {
  return (
    <div
      className={`h-3 min-w-3 px-3 py-2 rounded-xl border border-card-border bg-card/50 animate-pulse`}
      aria-hidden="true"
    />
  );
};
