"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type ConnectScreenProps = {
  onReset: () => void;
};

export function ConnectScreen({ onReset }: ConnectScreenProps) {
  const [requested, setRequested] = useState(false);

  return (
    <div className="screen-panel flex flex-1 flex-col justify-between gap-4 overflow-y-auto px-5 py-6 text-center">
      <div />
      <div className="space-y-4 py-8">
        <div>
          <p className="text-xs font-semibold text-accent-strong">상담 연계</p>
          <h2 className="mt-2 text-2xl font-semibold leading-tight text-slate-800">
            이야기를 이어가볼까요?
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-text-muted">
            생성된 사전 리포트가 연계 상담사에게 안전하게 전송됩니다.
          </p>
        </div>
        {requested ? (
          <p className="rounded-xl bg-accent-soft p-3.5 text-xs font-semibold leading-normal text-accent-strong">
            상담 예약 접수가 완료되었습니다.
          </p>
        ) : (
          <p className="rounded-xl bg-surface-muted p-3.5 text-[11px] leading-normal text-text-muted">
            데모 버전으로 실제 예약이나 상담 매칭은 발생하지 않습니다.
          </p>
        )}
      </div>
      <div className="space-y-2 shrink-0">
        {requested ? (
          <Button className="w-full bg-[#4f46e5] hover:bg-[#3f39b5] text-white" onClick={onReset}>
            처음으로 돌아가기
          </Button>
        ) : (
          <Button className="w-full" onClick={() => setRequested(true)}>
            상담 예약 신청
          </Button>
        )}
      </div>
    </div>
  );
}
