import React from "react";
import Image from "next/image";
import { TruckSvg } from "./TruckSvg";

/**
 * Hero emblem: the Route Wave logo symbol in a glowing glass ring,
 * with one small truck revolving around it on a dashed orbit.
 * The truck counter-rotates so it stays upright while orbiting.
 */
export function OrbitLogo() {
  return (
    <div
      className="rw-orbit-wrap relative mx-auto aspect-square w-64 sm:w-80 lg:w-[26rem]"
      aria-hidden="true"
    >
      {/* ambient glows */}
      <div className="absolute inset-6 rounded-full bg-blue-600/30 blur-3xl rw-glow-pulse" />
      <div className="absolute inset-16 rounded-full bg-amber-500/20 blur-3xl rw-glow-pulse-delayed" />

      {/* outer decorative rings */}
      <div className="absolute inset-0 rounded-full border border-blue-400/25" />
      <div className="absolute inset-4 rounded-full border border-dashed border-amber-400/35 rw-spin-slow-rev" />
      <div className="absolute inset-10 rounded-full border border-blue-300/15" />

      {/* orbiting truck: ring rotates, truck counter-rotates to stay upright */}
      <div className="absolute inset-0 rw-orbit">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <div className="rw-orbit-counter">
            <div className="rounded-2xl border border-amber-300/40 bg-slate-950/70 px-2 py-1 shadow-[0_0_28px_rgba(245,185,63,0.45)] backdrop-blur-sm">
              <TruckSvg className="w-20 sm:w-24" bob />
            </div>
          </div>
        </div>
      </div>

      {/* satellite dots on the orbit */}
      <div className="absolute inset-0 rw-orbit-fast">
        <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.95)]" />
      </div>
      <div className="absolute inset-4 rw-spin-slow-rev">
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(252,211,77,0.95)]" />
      </div>

      {/* logo disc */}
      <div className="absolute inset-[17%] flex items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-white/12 via-blue-500/10 to-slate-950/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_24px_60px_rgba(0,20,60,0.55)] backdrop-blur-md rw-float">
        <Image
          src="/logo-symbol.png"
          alt=""
          width={360}
          height={276}
          priority
          className="w-[78%] object-contain drop-shadow-[0_10px_24px_rgba(0,71,183,0.55)]"
        />
      </div>
    </div>
  );
}
