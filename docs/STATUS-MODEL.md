# Production Status Model

These labels are deliberately distinct. Never use one as a substitute for another.

| Status | Meaning |
|---|---|
| PROPOSED | Discussed but not approved |
| APPROVED | User explicitly approved the specification or scope |
| LOCKED | Approved decision is fixed unless the user authorizes a change |
| IMPLEMENTED | Code or content has been written |
| TESTED | A named test was actually executed and its result recorded |
| VALIDATED | Acceptance criteria were checked and the result supports the claim |
| BLOCKED | Work cannot proceed because a dependency or decision is missing |
| DEFERRED | Intentionally postponed |

## Reporting rules

- “Approved” describes authorization, not implementation.
- “Implemented” describes work present in the source, not successful execution.
- “Tested” must name the test and outcome.
- “Validated” must identify the acceptance criteria and evidence.
- If a test cannot run in the available environment, report **NOT RUN** or **BLOCKED**.
- A successful GitHub Actions workflow validates only the checks that workflow actually performs.
- Physical phone validation must not be claimed without a physical phone test.
