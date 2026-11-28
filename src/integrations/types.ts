export type InteractiveIntegration = {
  askQuestion(params: {
    member: string;
    question: string;
    key: string;
  }): Promise<string>;

  publishSummary(params: {
    member: string;
    summary: string;
  }): Promise<void>;
};
