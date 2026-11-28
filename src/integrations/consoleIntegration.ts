import { createInterface } from "node:readline/promises";
import process from "node:process";
import { InteractiveIntegration } from "./types.js";

export class ConsoleIntegration implements InteractiveIntegration {
  async askQuestion(params: {
    member: string;
    question: string;
    key: string;
  }): Promise<string> {
    const rl = createInterface({
      input: process.stdin,
      output: process.stdout
    });

    try {
      const answer = await rl.question(`\\n[${params.member}] ${params.question}\\n> `);
      return answer.trim();
    } finally {
      rl.close();
    }
  }

  async publishSummary(params: { member: string; summary: string }): Promise<void> {
    process.stdout.write(`\\nDaily scrum summary for ${params.member}:\\n${params.summary}\\n`);
  }
}
