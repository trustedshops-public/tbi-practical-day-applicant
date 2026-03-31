# Coding Task: Trust Signal Badge Pipeline

Welcome! In this exercise you'll build parts of a simplified version of the
Trusted Shops badge generation pipeline — the same kind of system our team
maintains in production.

## Context

The Trustbadge is a JavaScript widget loaded on tens of thousands of partner
shops. The badge files are **pre-generated** and served as static assets via
CloudFront — there is no on-demand rendering.

Every morning at 05:00 UTC, a scheduled pipeline runs:

```
EventBridge (cron)
  │
  ▼
Lambda: fetchBadgeData ──▶ External Review API
  │                         (fetches latest ratings)
  │ transforms data
  ▼
SQS Queue
  │
  ▼
Lambda: processBadgeUpdate
  │
  ├──▶ RDS (compare with stored data)
  │
  ├── unchanged? → skip
  │
  └── changed? → regenerate JS ──▶ S3 ──▶ invalidate CloudFront cache
```

## Setup

```bash
npm install
npm test        # runs Vitest — tests will fail until you implement the TODOs
```

## Your Tasks

The codebase has numbered **TODO** markers. Work through them in order:

| # | File | Task |
|---|------|------|
| **1** | `src/services/badgeDataTransformer.ts` | Transform external API data → internal BadgeData model |
| **2** | `src/services/badgeDiff.ts` | Compare incoming vs stored data, detect meaningful changes |
| **3** | `src/services/badgeGenerator.ts` | Generate a JS badge snippet from BadgeData |
| **4** | `src/handlers/fetchBadgeData.ts` | EventBridge-triggered Lambda: transform + send to SQS |
| **5** | `src/handlers/processBadgeUpdate.ts` | SQS-triggered Lambda: diff, regenerate if changed |
| **6–10** | `test/**/*.test.ts` | Write the marked test cases |

**You are not expected to finish everything.** Focus on quality over quantity.
We'd rather see three solid implementations with tests than five rushed ones.

## What's already provided

- **`src/types/index.ts`** — All TypeScript interfaces
- **`src/services/externalApiClient.ts`** — Mock external API (read-only)
- **`src/services/mock*.ts`** — Mock implementations of RDS, S3, SQS, and CloudFront
- **`test/fixtures/`** — Test data and event factory helpers

## Things we care about

- **TypeScript** — Use the provided types. Avoid `any`.
- **Data transformation** — Handling messy external data cleanly.
- **Security** — Badge data values get interpolated into JavaScript. Think about XSS.
- **Resilience** — One bad record shouldn't break an entire batch.
- **Tests** — We want to see your testing approach, not 100% coverage.
- **Communication** — Think out loud. Ask us questions. We're pairing with you.

## Things we don't care about

- Finishing everything
- Knowing AWS SDK syntax by heart (ask us!)
- Pixel-perfect badge HTML/CSS
- Over-engineering or premature abstraction

Good luck, and have fun!
