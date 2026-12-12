# Combined Audit Continuation — Job Page Sample + Cloudflare Worker Read-only Check
Date: 12 December 2026
Branch: audit-question-banks-mocktests-2026-12-12

## Job page metadata sample
Read 10 generated job-page HTML files from the production/default branch. This is a sample, not the remaining full 31-page audit.

- All 10 sampled pages contained a canonical link.
- All 10 had a title element.
- 7 pages contained a JSON-LD block that parsed successfully; the other 3 had no JSON-LD block in the fetched HTML. Two of the no-schema examples appear to be older/expired postings based on their page titles, but their expiration status must be confirmed before deciding whether omission is intentional.
- One sampled Northern Railway duplicate page had no JobPosting JSON-LD; the corresponding primary page had valid parseable JobPosting JSON-LD. This is consistent with the existing duplicate/noindex policy.
- No malformed JSON-LD was found in the seven schema-bearing pages sampled.

Sampled IDs:
-P7VmJfnph6pVqfXQEM8, -P7W6AfWr_5bNxfPYU9b, -P7gNj2vBc_fX0ui_RoX, -P7gQOvX5Fr_iUuKBy3x, -P7gQqNG7qnM1iOK5Vmt, -P7qarEzj-XcgWwKTM3j, -P7ql-a_zkxLw1J4WSn9, -P7v6nAgj0WMnOlcj0fJ, -P7v7ypu9EE9VV1tASjI, -P7v95WgCjD0T0OVzyz0.

## Cloudflare Worker read-only configuration check
Cloudflare API architecture inspection confirms the named spam-protection Worker exists and has a 100% deployed version. Its deployment was created 11 December 2026. Its workers.dev endpoint is enabled. Logs are enabled; traces are disabled. The architecture scan completed its supported discovery categories.

This confirms deployment/configuration presence only. It does NOT prove a successful live Turnstile challenge, Firebase write, rate-limit behavior, or end-to-end submission test. No secrets were read. No Worker settings, secrets, code, or deployment were changed.

## Disposition
- Canonical/title sample: PASS (10/10).
- JSON-LD parse sample: PASS for all 7 present blocks; 3 pages require archive/duplicate status confirmation.
- Full 31-page canonical/schema sweep: still pending.
- Cloudflare deployed Worker presence: PASS.
- Live anti-bot submission/security behavior: not independently exercised.
- Firebase live rules: not read in this pass.

Audit-only. No production code, question data, database rules, Cloudflare configuration, or deployments were changed.
