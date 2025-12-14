import React from "react";
import { useScrollProgress } from "./hooks/useScrollProgress";

export default function ScrollProgressBar() {
  const { scrollProgress } = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 w-full h-1.5 bg-transparent z-[60] pointer-events-none">
      <div
        className="h-full bg-[#ff6600] transition-all duration-100 ease-out shadow-[0_0_10px_#ff6600]"
        style={{ width: `${scrollProgress}%` }}
      />
    </div>
  );
}