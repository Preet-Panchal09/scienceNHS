---
type: "query"
date: "2026-08-09T03:01:09.674984+00:00"
question: "When I try to sign-up for the newsletter, it says i can't be added right now. Fix this issue."
contributor: "graphify"
source_nodes: ["Footer()", "Environment", "config"]
---

# Q: When I try to sign-up for the newsletter, it says i can't be added right now. Fix this issue.

## Answer

Expanded from original query via graph vocab: [api, form, footer, config, environment, flow]. The existing graph was stale and did not contain the current newsletter or Resend nodes. Production runtime logs identified the root cause: RESEND_API_KEY used Resend's Sending access integration key, but the contact and segment operations require Full access. Created a new Full-access Resend key, replaced the Vercel variable for all environments, redeployed production, and verified the public signup end to end: HTTP 200, contact added to Science NHS Newsletter, welcome email delivered, and no errors on the new deployment. The synthetic test contact was deleted afterward.

## Source Nodes

- Footer()
- Environment
- config