# Daily Scrum Bot Architecture

## Goals

- Ask each team member three questions daily:
  - What did you do yesterday?
  - What are you working on today?
  - What blockers do you have?
- Keep interactions conversational and per-user.
- Support multiple messaging integrations without changing business logic.

## Proposed Architecture

```mermaid
flowchart LR
    S[Scheduler] --> O[Scrum Orchestrator]
    O --> I[Integration Adapter]
    I --> U[User]
    U --> I
    I --> O
    O --> R[Report Store]
    O --> N[Summary Publisher]
```

## Components

- Scheduler: Triggers daily scrum flow by cron/timezone.
- Scrum Orchestrator: Runs the question sequence and validation rules.
- Integration Adapter: Converts bot actions to platform APIs (Slack/Teams/Telegram/etc.).
- Report Store: Persists responses for analytics and historical tracking.
- Summary Publisher: Sends summary to a channel, email, or issue tracker.

## Adapter Contract

Every integration should implement:
- askQuestion(member, question, key) -> answer
- publishSummary(member, summary) -> void

This keeps core business logic independent from transport channels.

## Non-Functional Requirements

- Reliability: Retry transient delivery failures.
- Observability: Metrics for completion rates and response latency.
- Security: Secrets in environment manager, signed webhook verification.
- Privacy: Minimize stored sensitive content; define retention windows.
