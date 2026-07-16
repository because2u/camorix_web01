import { Button } from "@/components/ui/Button";

type ConsentScreenProps = {
  onAgree: () => void;
};

export function ConsentScreen({ onAgree }: ConsentScreenProps) {
  return (
    <div className="screen-panel flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6">
      <div className="space-y-4">
        <p className="text-xs font-medium text-accent-strong">
          안내와 동의
        </p>
        <h2 className="text-2xl font-medium leading-tight text-slate-800">
          이 대화는 진단이 아닙니다.
        </h2>
        <p className="text-xs leading-relaxed text-text-muted">
          스마트 사전 문진을 통해 답변 내용을 정리하여, 상담 전 활용할 사전 참고용 리포트를 생성합니다.
        </p>
      </div>

      <div className="space-y-2 rounded-xl bg-surface-muted p-4 text-[11px] leading-relaxed text-text-muted">
        <p>• 답변 텍스트와 비접촉 반응 분석 정보 포함</p>
        <p>• 결과는 초기 상담 참고 자료로만 활용</p>
        <p>• 본 체험은 데모용 시각적 연출입니다</p>
      </div>

      <Button className="w-full" onClick={onAgree}>
        동의하고 시작하기
      </Button>
    </div>
  );
}
