import type { DemoQuestion, DemoReport } from "@/types/demo";

export const demoScenario: DemoQuestion[] = [
  {
    id: 1,
    aiQuestion: "최근 스스로 조절하기 어렵다고 느낀 순간이 있었나요?",
    mockUserAnswer:
      "최근에는 혼자 해결하려고 했는데, 생각보다 조절이 잘 안 되는 순간이 있었어요.",
    signalSummary: {
      latency: "답변 전 짧은 망설임",
      voice: "조심스럽고 낮아지는 발화 흐름",
      expression: "질문 초반 시선이 잠시 흔들리는 연출",
    },
  },
  {
    id: 2,
    aiQuestion: "그 상황을 다른 사람에게 이야기하기 어려웠던 이유가 있나요?",
    mockUserAnswer:
      "괜히 제가 문제 있는 사람처럼 보일까 봐 쉽게 말하지 못했어요.",
    signalSummary: {
      latency: "첫 문장 전 긴 호흡",
      voice: "단어 선택이 조심스러워지는 흐름",
      expression: "대답 중간에 시선이 아래로 향하는 연출",
    },
  },
  {
    id: 3,
    aiQuestion: "혼자 해결하려고 했을 때 가장 힘들었던 점은 무엇이었나요?",
    mockUserAnswer:
      "괜찮아진 줄 알다가도 다시 반복될 때가 제일 힘들었어요.",
    signalSummary: {
      latency: "질문 직후 짧게 멈춘 뒤 답변 시작",
      voice: "후반부로 갈수록 작아지는 발화",
      expression: "반복을 말할 때 표정이 굳어지는 연출",
    },
  },
  {
    id: 4,
    aiQuestion: "누군가와 이야기한다면 어떤 방식이 가장 덜 부담스러울 것 같나요?",
    mockUserAnswer:
      "처음부터 마주 보고 말하기보다는, 먼저 정리된 내용을 보여주고 시작하면 조금 편할 것 같아요.",
    signalSummary: {
      latency: "답변 전 생각을 정리하는 간격",
      voice: "구체적인 대안을 말하며 안정되는 흐름",
      expression: "상담 전환 가능성을 말할 때 긴장이 완화되는 연출",
    },
  },
  {
    id: 5,
    aiQuestion: "지금 상담사와 이어서 이야기해보는 것에 대해 어떤 느낌이 드나요?",
    mockUserAnswer:
      "아직 조금 망설여지지만, 혼자 두는 것보다는 이야기해보는 게 나을 수도 있을 것 같아요.",
    signalSummary: {
      latency: "긍정과 망설임 사이의 짧은 멈춤",
      voice: "조심스럽지만 끝에서는 조금 또렷해지는 발화",
      expression: "마지막 문장에서 고개가 살짝 올라가는 연출",
    },
  },
];

export const demoReport: DemoReport = {
  responseSummary:
    "최근 스스로 조절하기 어려운 순간을 경험했으며, 이를 다른 사람에게 말하는 데 부담을 느끼고 있습니다.",
  disclosureFlow:
    "초반에는 짧고 조심스럽게 답했지만, 후반 질문에서는 상담으로 이어질 수 있는 방식을 구체적으로 설명하기 시작했습니다.",
  behaviorSignals: [
    "답변 전 망설임이 반복적으로 나타남",
    "특정 질문에서 발화 속도가 느려지는 흐름",
    "상담 연결 질문에서 긍정과 부담이 함께 나타남",
  ],
  counselorQuestions: [
    "혼자 해결하려고 했던 방식은 무엇이었나요?",
    "누군가에게 말하기 어려웠던 가장 큰 이유는 무엇인가요?",
    "상담을 시작한다면 어떤 방식이 가장 덜 부담스러울까요?",
  ],
};

export const analyzingChecklist = [
  "답변 내용 요약 중",
  "발화 지연 흐름 확인 중",
  "망설임 구간 정리 중",
  "목소리 변화 패턴 요약 중",
  "표정 반응 흐름 정리 중",
  "상담 참고 리포트 생성 중",
];
