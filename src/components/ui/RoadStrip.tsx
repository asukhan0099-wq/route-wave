import React from "react";
import { TruckSvg } from "./TruckSvg";

/**
 * Animated highway strip: scrolling lane markings with trucks
 * driving across in both directions (wheels spinning, gentle bob).
 */
export function RoadStrip({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`rw-road relative overflow-hidden border-y border-blue-400/20 bg-gradient-to-b from-[#07162e] via-[#0a1f3f] to-[#050d1d] ${className}`}
    >
      {/* far lane (smaller truck, right to left) */}
      <div className="rw-lane-dashes rw-lane-dashes-far absolute left-0 right-0 top-[30%] h-[3px] opacity-50" />
      <div className="rw-drive-rtl absolute top-1 w-24 opacity-80 sm:w-32">
        <TruckSvg bob flip className="w-full" />
      </div>

      {/* near lane (main truck, left to right) */}
      <div className="rw-lane-dashes absolute bottom-[16%] left-0 right-0 h-1" />
      <div className="rw-drive-ltr absolute bottom-2 w-40 sm:w-56">
        <TruckSvg bob className="w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)]" />
      </div>

      {/* edge lines */}
      <div className="absolute left-0 right-0 top-2 h-px bg-amber-400/40" />
      <div className="absolute bottom-2 left-0 right-0 h-px bg-amber-400/40" />
      <div className="h-24 sm:h-32" />
    </div>
  );
}
