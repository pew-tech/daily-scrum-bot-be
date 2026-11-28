import cron from "node-cron";
import { config } from "./config/env.js";
import { ScrumBot } from "./core/scrumBot.js";
import { ConsoleIntegration } from "./integrations/consoleIntegration.js";
import { InteractiveIntegration } from "./integrations/types.js";

function buildIntegration(name: string): InteractiveIntegration {
  if (name === "console") {
    return new ConsoleIntegration();
  }

  throw new Error(
    `Unsupported integration '${name}'. Add an adapter in src/integrations and wire it in buildIntegration().`
  );
}

async function runDaily(bot: ScrumBot, member: string): Promise<void> {
  await bot.collectDailyScrum(member);
}

async function bootstrap(): Promise<void> {
  const integration = buildIntegration(config.integration);
  const bot = new ScrumBot(integration);

  if (config.runOnStartup) {
    await runDaily(bot, config.teamMember);
  }

  cron.schedule(
    config.scrumCron,
    async () => {
      await runDaily(bot, config.teamMember);
    },
    { timezone: config.timezone }
  );

  process.stdout.write(
    `Daily scrum bot running with integration=${config.integration}, cron='${config.scrumCron}', timezone='${config.timezone}'.\\n`
  );
}

bootstrap().catch((error: unknown) => {
  process.stderr.write(`Boot error: ${String(error)}\\n`);
  process.exit(1);
});
