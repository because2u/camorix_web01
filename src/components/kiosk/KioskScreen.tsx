import type { ReactNode } from "react";

type KioskScreenProps = {
  children: ReactNode;
  className?: string;
};

export function KioskScreen({ children, className = "" }: KioskScreenProps) {
  return (
    <div
      className={`flex h-full min-h-0 flex-col overflow-hidden bg-surface ${className}`}
    >
      {children}
    </div>
  );
}
