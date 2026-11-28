export type ScrumAnswers = {
  yesterday: string;
  today: string;
  blockers: string;
};

export type ScrumReport = {
  member: string;
  answeredAt: string;
  answers: ScrumAnswers;
};

export const DAILY_QUESTIONS = {
  yesterday: "What did you do yesterday?",
  today: "What are you working on today?",
  blockers: "What blockers do you have?"
} as const;

export type QuestionKey = keyof typeof DAILY_QUESTIONS;
