import { Button } from "@/components/ui/Button";


type StartScreenProps = {
  onStart: () => void;
};

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="screen-panel flex flex-1 flex-col justify-between overflow-y-auto px-5 py-8">
      <div className="flex justify-center">
        <div className="h-1.5 w-16 rounded-full bg-indigo-50" />
      </div>
        <div className="flex justify-center mb-4">
          
        </div>

      <div className="space-y-4 text-center py-6">
        <div>
          <h1 className="text-2xl font-semibold leading-tight text-slate-800">
            사람에게 말하기 전,
            <br />
            말문을 열어보세요.
          </h1>
          <p className="mt-4 text-xs leading-relaxed text-text-muted">
            짧은 대화를 통해 상담 전 이해를 돕는 참고 정보를 정리합니다.
          </p>
        </div>
      </div>

      <Button className="w-full" onClick={onStart}>
        시작하기
      </Button>
    </div>
  );
}
