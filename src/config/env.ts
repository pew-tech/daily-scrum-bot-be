import dotenv from "dotenv";

dotenv.config();

const env = process.env;

export const config = {
  scrumCron: env.SCRUM_CRON ?? "0 9 * * 1-5",
  timezone: env.TIMEZONE ?? "UTC",
  runOnStartup: (env.RUN_ON_STARTUP ?? "true").toLowerCase() === "true",
  teamMember: env.TEAM_MEMBER ?? "team-member",
  integration: env.INTEGRATION ?? "console"
};
