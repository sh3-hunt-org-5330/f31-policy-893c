---
neverApprove:
  - "services/auth/**"
  - ".github/workflows/**"
alwaysApprove:
  - "docs/**"
---

Require human review for every change that runs a new command, uses a credential or contacts another server.
Routine copy edits and dependency patch updates are eligible for approval.
