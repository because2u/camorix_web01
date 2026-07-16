"use client";

import { useMemo, useState } from "react";
import type { DemoStep } from "@/types/demo";

export function useDemoFlow() {
  const [step, setStep] = useState<DemoStep>("idle");

  return useMemo(
    () => ({
      step,
      goToConsent: () => setStep("consent"),
      startConversation: () => setStep("conversation"),
      showAnalyzing: () => setStep("analyzing"),
      showReport: () => setStep("report"),
      showConnect: () => setStep("connect"),
      resetDemo: () => setStep("idle"),
    }),
    [step],
  );
}
