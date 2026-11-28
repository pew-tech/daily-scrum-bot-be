import { DAILY_QUESTIONS, QuestionKey, ScrumAnswers, ScrumReport } from "./types.js";
import { InteractiveIntegration } from "../integrations/types.js";

export class ScrumBot {
  constructor(private readonly integration: InteractiveIntegration) {}

  async collectDailyScrum(member: string): Promise<ScrumReport> {
    const keys = Object.keys(DAILY_QUESTIONS) as QuestionKey[];
    const answers = {} as ScrumAnswers;

    for (const key of keys) {
      const question = DAILY_QUESTIONS[key];
      const response = await this.integration.askQuestion({
        member,
        question,
        key
      });

      answers[key] = response || "No answer provided";
    }

    const report: ScrumReport = {
      member,
      answeredAt: new Date().toISOString(),
      answers
    };

    await this.integration.publishSummary({
      member,
      summary: this.formatReport(report)
    });

    return report;
  }

  formatReport(report: ScrumReport): string {
    return [
      `Answered at: ${report.answeredAt}`,
      `- Yesterday: ${report.answers.yesterday}`,
      `- Today: ${report.answers.today}`,
      `- Blockers: ${report.answers.blockers}`
    ].join("\\n");
  }
}
