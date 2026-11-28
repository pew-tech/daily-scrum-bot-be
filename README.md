# Daily Scrum Bot

A pluggable daily scrum bot that asks each team member:
- What did you do yesterday?
- What are you working on today?
- What blockers do you have?

The bot is built with an integration adapter pattern so you can add Slack, Teams, Telegram, or other channels without changing core logic.

## Current Status

- Git repository initialized
- TypeScript project scaffolded
- Interactive console integration implemented (MVP)
- Architecture and integration options documented

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Configure environment:

```bash
cp .env.example .env
```

3. Run in development mode:

```bash
npm run dev
```

The console integration will ask the three scrum questions interactively and print a summary.

## Configuration

Environment variables:
- SCRUM_CRON: cron expression (default: 0 9 * * 1-5)
- TIMEZONE: IANA timezone (default: UTC)
- RUN_ON_STARTUP: run once on startup (true/false)
- TEAM_MEMBER: user display name
- INTEGRATION: integration adapter name (currently console)

## Project Structure

- src/core: domain and orchestration logic
- src/integrations: adapter interfaces and implementations
- src/config: environment and runtime config
- docs/architecture.md: architecture blueprint
- docs/integration-options.md: software architect analysis of platform choices

## Next Step to Productize

Implement one production adapter:
- Slack: use interactive messages + Events API callbacks
- Teams: use Bot Framework + Adaptive Cards
- Telegram: use inline keyboard and callback queries

The app already has the adapter seam to plug these in.
