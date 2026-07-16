import type { ReactNode } from "react";

type KioskFrameProps = {
  children: ReactNode;
};

export function KioskFrame({ children }: KioskFrameProps) {
  return (
    <div className="flex flex-col items-center w-[280px] sm:w-[320px] shrink-0 mx-auto">
      <section
        aria-label="마인드톡 스마트문진 모바일 데모"
        className="relative w-full rounded-[36px] bg-[#1d1d1f] p-2.5 shadow-2xl ring-1 ring-white/15 z-10 border-[5px] border-[#3a3a3c]"
      >
        {/* Dynamic Island Style Camera Module */}
        <div className="absolute top-4.5 left-1/2 -translate-x-1/2 h-4 w-16 bg-black rounded-full z-20 flex items-center justify-center gap-1.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]">
          {/* Camera Lens */}
          <div className="relative flex items-center justify-center">
            <div className="h-1.5 w-1.5 rounded-full bg-[#0d0d0d]" />
            <div className="absolute h-0.5 w-0.5 rounded-full bg-blue-500/80 shadow-[0_0_4px_rgba(59,130,246,0.8)]" />
          </div>
          {/* Sensor */}
          <div className="h-1 w-1 rounded-full bg-[#1c1c1e]" />
        </div>

        {/* Inner Screen */}
        <div className="relative h-[380px] sm:h-[450px] overflow-hidden rounded-[26px] border border-neutral-300 bg-surface text-foreground shadow-inner">
          {children}
          
          {/* Screen Glass Reflection */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] to-transparent pointer-events-none z-50" />
        </div>

        {/* Home Indicator Bar (iOS Style bottom bar) */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 w-20 h-1 bg-black/15 rounded-full z-50 pointer-events-none" />
      </section>
    </div>
  );
}
