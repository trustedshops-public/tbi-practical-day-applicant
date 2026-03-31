# Architecture Exercise: Badge Generation & Delivery Pipeline

**Format:** Collaborative whiteboarding (~30 minutes)
**Goal:** Design the end-to-end system for pre-generating and serving trust badges at scale

---

## Scenario

Our Trustbadge is a JavaScript widget loaded on tens of thousands of partner
shop websites. Each shop has a unique badge showing their trust rating, review
count, and branding.

These badge JS files are **pre-generated** — they are static files served by
CloudFront. There is no on-demand rendering when a user visits a shop.

Every morning at 05:00 UTC, a scheduled pipeline runs that:

1. Fetches the latest review data from external services
2. Compares it with what we currently have stored
3. Regenerates the badge JS file only if something changed
4. Updates the CDN so users see the latest badge

We'd like you to help us architect this pipeline on the whiteboard. Think about
the AWS services involved, how data flows between them, and what happens when
things go wrong.

---

## Requirements

| Requirement | Detail |
|-------------|--------|
| **Schedule** | Pipeline runs daily at 05:00 UTC via EventBridge cron |
| **Freshness** | Changes must be reflected on live shops within the next pipeline run |
| **Latency** | Badge JS must load in <100ms globally (EU primary, US/APAC secondary) |
| **Scale** | 50,000+ shops, 100M+ badge loads per day |
| **Efficiency** | Only regenerate & invalidate when data actually changes |
| **Reliability** | A failed generation must never break a live badge |
| **Cost** | Prefer serverless/pay-per-use over always-on infrastructure |

---

## What we're looking for

- How you think about **data flow** through a distributed system
- Your approach to **failure modes** and resilience
- **Trade-off reasoning** — why certain design choices matter
- How you communicate and structure your thinking on a whiteboard

This is a collaborative exercise — we'll ask questions, suggest constraints, and explore ideas together.
