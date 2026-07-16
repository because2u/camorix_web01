import { Button } from "@/components/ui/Button";
import { Check, TrendingUp, Shield } from "lucide-react";

type ReportScreenProps = {
  onConnect: () => void;
};

export function ReportScreen({ onConnect }: ReportScreenProps) {
  const metrics = [
    { label: "스트레스 반응", value: 65, status: "주의", color: "bg-warm", statusClass: "text-[#d97706]" },
    { label: "긴장 수준", value: 38, status: "양호", color: "bg-success", statusClass: "text-success" },
    { label: "피로 누적", value: 52, status: "보통", color: "bg-accent", statusClass: "text-text-soft" }
  ];

  return (
    <div className="flex h-full min-h-0 flex-col bg-surface text-foreground font-normal">
      {/* Header: Clean & Modern */}
      <header className="flex min-h-14 items-center justify-between border-b border-line-soft bg-surface/95 px-5 py-3 shrink-0">
        <div>
          <p className="text-[10px] font-semibold tracking-wider text-text-soft uppercase">
            분석 리포트
          </p>
          <p className="mt-0.5 text-base font-semibold text-slate-800">
            사전 상담 리포트
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-semibold text-accent-strong border border-line-soft/60">
          <Check className="w-3 h-3 text-accent-strong" />
          분석 완료
        </div>
      </header>

      {/* Scrollable Container */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        
        {/* Section 1: Metrics */}
        <div className="space-y-2">
          <h4 className="text-[10px] font-semibold uppercase tracking-wider text-text-soft flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-accent-strong" /> 심리 상태 지표
          </h4>
          <div className="rounded-xl border border-line-soft bg-surface-raised p-4 shadow-sm space-y-3.5">
            {metrics.map((m) => (
              <div key={m.label} className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-medium">
                  <span className="text-text-muted">{m.label}</span>
                  <div className="flex gap-2 items-center">
                    <span className="text-foreground font-semibold">{m.value}%</span>
                    <span className={`text-[10px] font-bold ${m.statusClass}`}>
                      {m.status}
                    </span>
                  </div>
                </div>
                <div className="h-1.5 w-full rounded-full bg-surface-muted overflow-hidden">
                  <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Summary opinion */}
        <div className="rounded-xl border border-line-soft bg-surface-raised p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
            <Shield className="w-4 h-4 text-accent-strong" />
            종합 소견 요약
          </div>
          <p className="text-[11px] leading-relaxed text-text-muted">
            최근 업무 과부하와 관련된 언급이 주를 이루고 있으며, 음성 주파수 편차 분석 결과 일시적인 긴장 상태가 감지되었습니다. 전반적인 심리 안정을 위해 상담 연계를 통한 관리를 추천합니다.
          </p>
        </div>

        {/* GDPR Notice */}
        <div className="rounded-lg bg-surface-muted p-2.5 text-[9px] leading-relaxed text-text-soft text-center border border-line-soft/40">
          * 작성된 정보는 개인정보 보호 정책에 따라 암호화되며, 지정된 전문 상담사 외에는 일체 비공개 처리됩니다.
        </div>

        <Button className="w-full shrink-0" onClick={onConnect}>
          상담 연계 진행하기
        </Button>
      </div>
    </div>
  );
}
