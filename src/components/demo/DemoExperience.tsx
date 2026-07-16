"use client";

import { KioskFrame } from "@/components/kiosk/KioskFrame";
import { KioskScreen } from "@/components/kiosk/KioskScreen";
import { AnalyzingScreen } from "@/components/demo/AnalyzingScreen";
import { ConnectScreen } from "@/components/demo/ConnectScreen";
import { ConsentScreen } from "@/components/demo/ConsentScreen";
import { ConversationScreen } from "@/components/demo/ConversationScreen";
import { ReportScreen } from "@/components/demo/ReportScreen";
import { StartScreen } from "@/components/demo/StartScreen";
import { useDemoFlow } from "@/hooks/useDemoFlow";

type DemoExperienceProps = {
  flow: ReturnType<typeof useDemoFlow>;
};

export function DemoExperience({ flow }: DemoExperienceProps) {
  if (flow.step === "conversation") {
    return <ConversationScreen onComplete={flow.showAnalyzing} />;
  }

  return (
    <KioskFrame>
      <KioskScreen>
        {flow.step === "idle" ? (
          <StartScreen onStart={flow.goToConsent} />
        ) : null}
        {flow.step === "consent" ? (
          <ConsentScreen onAgree={flow.startConversation} />
        ) : null}
        {flow.step === "analyzing" ? (
          <AnalyzingScreen onComplete={flow.showReport} />
        ) : null}
        {flow.step === "report" ? (
          <ReportScreen onConnect={flow.showConnect} />
        ) : null}
        {flow.step === "connect" ? (
          <ConnectScreen onReset={flow.resetDemo} />
        ) : null}
      </KioskScreen>
    </KioskFrame>
  );
}
