export type DemoStep =
  | "idle"
  | "consent"
  | "conversation"
  | "analyzing"
  | "report"
  | "connect";

export type ConversationPhase = "ai_speaking" | "user_listening" | "stt_typing";

export type BehaviorSignalSummary = {
  latency: string;
  voice: string;
  expression: string;
};

export type DemoQuestion = {
  id: number;
  aiQuestion: string;
  mockUserAnswer: string;
  signalSummary: BehaviorSignalSummary;
};

export type DemoReport = {
  responseSummary: string;
  disclosureFlow: string;
  behaviorSignals: string[];
  counselorQuestions: string[];
};
