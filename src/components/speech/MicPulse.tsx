import { Mic } from "lucide-react";

export function MicPulse() {
  return (
    <div className="relative mx-auto flex size-36 items-center justify-center">
      <span className="mic-ring absolute size-full rounded-full bg-indigo-50 animate-ping opacity-75" />
      <span className="mic-ring absolute size-28 rounded-full bg-indigo-100/50 [animation-delay:260ms] animate-pulse" />
      <div className="relative flex size-20 items-center justify-center rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-emerald-400 text-white shadow-xl shadow-indigo-500/20 ring-4 ring-indigo-50">
        <Mic className="w-7 h-7 text-white" />
      </div>
    </div>
  );
}
