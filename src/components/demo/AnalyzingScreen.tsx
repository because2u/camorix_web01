"use client";

import { useEffect, useState } from "react";
import { analyzingChecklist } from "@/data/demoScenario";
import { Button } from "@/components/ui/Button";

type AnalyzingScreenProps = {
  onComplete: () => void;
};

export function AnalyzingScreen({ onComplete }: AnalyzingScreenProps) {
  const [completedCount, setCompletedCount] = useState(0);
  const isComplete = completedCount >= analyzingChecklist.length;

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCompletedCount((count) => {
        if (count >= analyzingChecklist.length) {
          window.clearInterval(interval);
          return count;
        }

        return count + 1;
      });
    }, 620);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="screen-panel flex flex-1 flex-col justify-between gap-4 overflow-y-auto px-5 py-6">
      <div className="space-y-3">
        <p className="text-xs font-semibold text-accent-strong">분석 중</p>
        <h2 className="text-xl font-semibold leading-tight text-slate-800">
          응답 흐름 분석 중
        </h2>
        <p className="text-xs leading-relaxed text-text-muted">
          답변 텍스트와 비접촉 감정 신호를 분석하여 상담 사전 참고용 리포트를 생성합니다.
        </p>
      </div>

      <div className="space-y-2">
        {analyzingChecklist.map((item, index) => {
          const completed = index < completedCount;

          return (
          <div
            className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-medium shadow-sm transition ${
              completed ? "bg-surface-raised" : "bg-surface-muted text-text-soft"
            }`}
            key={item}
          >
            <span
              className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                completed
                  ? "bg-success text-white"
                  : "bg-surface-raised text-text-soft"
              }`}
            >
              {completed ? "✓" : index + 1}
            </span>
            <span className="truncate">{item}</span>
          </div>
          );
        })}
      </div>

      <Button className="w-full shrink-0" disabled={!isComplete} onClick={onComplete}>
        {isComplete ? "리포트 보기" : "정리 중..."}
      </Button>
    </div>
  );
}
