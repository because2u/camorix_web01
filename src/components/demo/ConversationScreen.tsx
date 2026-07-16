"use client";

import { useEffect, useMemo, useState } from "react";
import { demoScenario } from "@/data/demoScenario";
import { KioskFrame } from "@/components/kiosk/KioskFrame";
import { KioskScreen } from "@/components/kiosk/KioskScreen";
import { SpeechStatusBadge } from "@/components/speech/SpeechStatusBadge";
import { TypingText } from "@/components/speech/TypingText";
import { VoiceWave } from "@/components/speech/VoiceWave";
import type { ConversationPhase } from "@/types/demo";

type ConversationScreenProps = {
  onComplete: () => void;
};

const phaseDurations: Record<ConversationPhase, number> = {
  ai_speaking: 2600,
  user_listening: 2200,
  stt_typing: 3800,
};

export function ConversationScreen({ onComplete }: ConversationScreenProps) {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState<ConversationPhase>("ai_speaking");

  const totalQuestions = demoScenario.length;
  const currentQuestion = demoScenario[questionIndex];
  const isLastQuestion = questionIndex === totalQuestions - 1;
  const progressLabel = `${questionIndex + 1} / ${totalQuestions}`;

  const phaseLabel = useMemo(() => {
    if (phase === "ai_speaking") return "음성 안내 중";
    if (phase === "user_listening") return "음성 입력 중";
    return "텍스트 변환 중";
  }, [phase]);

  useEffect(() => {
    const duration =
      phase === "stt_typing"
        ? Math.max(phaseDurations.stt_typing, currentQuestion.mockUserAnswer.length * 34 + 700)
        : phaseDurations[phase];

    const timeout = window.setTimeout(() => {
      if (phase === "ai_speaking") {
        setPhase("user_listening");
        return;
      }

      if (phase === "user_listening") {
        setPhase("stt_typing");
        return;
      }

      if (isLastQuestion) {
        onComplete();
        return;
      }

      setQuestionIndex((index) => index + 1);
      setPhase("ai_speaking");
    }, duration);

    return () => window.clearTimeout(timeout);
  }, [currentQuestion.mockUserAnswer.length, isLastQuestion, onComplete, phase]);

  return (
    <KioskFrame>
      <KioskScreen>
        <ConversationDeviceScreen
          phase={phase}
          phaseLabel={phaseLabel}
          progressLabel={progressLabel}
          question={currentQuestion.aiQuestion}
          transcript={currentQuestion.mockUserAnswer}
          signalSummary={currentQuestion.signalSummary}
        />
      </KioskScreen>
    </KioskFrame>
  );
}

type ConversationDeviceScreenProps = {
  phase: ConversationPhase;
  phaseLabel: string;
  progressLabel: string;
  question: string;
  transcript: string;
  signalSummary: {
    latency: string;
    voice: string;
    expression: string;
  };
};

function ConversationDeviceScreen({
  phase,
  phaseLabel,
  progressLabel,
  question,
  transcript,
  signalSummary,
}: ConversationDeviceScreenProps) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <header className="flex min-h-14 items-center justify-between gap-4 border-b border-line-soft bg-surface/95 px-5 py-3 shrink-0">
        <div>
          <p className="text-base font-semibold leading-none text-slate-800">
            대화 진행 중
          </p>
        </div>
        <p className="rounded-full bg-accent-soft px-3 py-1 text-sm font-semibold text-accent-strong">
          {progressLabel}
        </p>
      </header>

      <div className="screen-panel flex flex-1 flex-col justify-between gap-3 overflow-y-auto px-5 py-4 text-center">
        <div className="flex justify-center">
          <SpeechStatusBadge label={phaseLabel} />
        </div>

        {phase === "ai_speaking" ? (
          <div className="space-y-3 py-4">
            <VoiceWave tone="ai" />
            <h2 className="text-base font-semibold leading-tight text-slate-800 px-2">{question}</h2>
            <p className="text-[10px] text-text-muted">
              질문 음성 안내 중
            </p>
          </div>
        ) : null}

        {phase === "user_listening" ? (
          <div className="space-y-3 py-6">
            <VoiceWave tone="user" />
            <p className="text-[10px] text-text-muted">
              사용자 답변 음성 감지 중
            </p>
          </div>
        ) : null}

        {phase === "stt_typing" ? (
          <div className="space-y-3 text-left">
            <p className="text-[10px] font-semibold text-text-soft">실시간 자막</p>
            <div className="min-h-24 rounded-xl border border-line-soft bg-surface-raised p-3 text-sm leading-relaxed shadow-sm">
              <TypingText key={transcript} text={transcript} />
            </div>
            <p className="text-[10px] text-text-muted">
              음성 답변 텍스트 변환 중
            </p>
          </div>
        ) : null}

        {/* Real-time Bio-Signal Analysis Panel */}
        <div className="mt-2 border-t border-line-soft/80 pt-3 text-left space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-accent-strong flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              실시간 감정 및 반응 분석
            </p>
            <span className="text-[8px] font-mono text-text-soft">LIVE MONITOR</span>
          </div>
          
          <div className="grid grid-cols-1 gap-1 bg-surface-muted/60 p-2.5 rounded-lg border border-line-soft/40 text-[9px] text-text-muted leading-relaxed font-mono">
            {phase === "ai_speaking" ? (
              <p className="text-center text-text-soft py-2 italic animate-pulse">사용자 반응 감지 대기 중...</p>
            ) : (
              <div className="space-y-1">
                <p><span className="text-accent-strong font-semibold">● 대기 반응:</span> {signalSummary.latency}</p>
                <p><span className="text-accent-strong font-semibold">● 음성 특성:</span> {signalSummary.voice}</p>
                <p><span className="text-accent-strong font-semibold">● 미세 표정:</span> {signalSummary.expression}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
