import React from "react";

export default function Loader({ label = "Loading…" }) {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-white/80">
      <div
        className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white/90"
        aria-hidden="true"
      />
      <div className="text-sm">{label}</div>
    </div>
  );
}

