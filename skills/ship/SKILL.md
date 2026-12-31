---
name: ship
description: "Open or update this branch's PR, then squash and merge it once CI passes."
disable-model-invocation: true
---

Invoking `ship` authorises you to push this branch, open or update its PR and squash-merge that PR only.

1. Fetch the default branch. Inspect the full diff, working tree and any open PR. Stop if there's nothing to ship, you're on the default branch or the branch is stacked.
2. Check the PR now, on each notification and before merging. Stop for a non-default base, drafts, holds like `needs-testing`, requested changes, unresolved review threads or unexpected commits.
3. Ask about unrelated changes. Commit only changes for this task and run the repo's checks.
4. Call the Skill tool with "pr" for the body. Follow the repo's screenshot guidance for visible changes. Push and open or update the PR. In T3 Code, call `link_pull_request` immediately unless `pull_request_create` linked it.
5. Compare the current head's checks with workflows and branch rules. Wait for complete runs, including late summary jobs. Missing results never count as passing.
6. While waiting for CI, approval or a queued merge, call `watch_pull_request` once with `until: "merged"` in T3 Code. End the turn and recheck on notification. Elsewhere use completion events or tell the user when to resume. Never poll.
7. Squash-merge the verified head (`expectedHeadSha`) only after every check, including optional ones, passes or is skipped by design. Use auto-merge only if required checks cover all CI. Never bypass protections or use admin rights.
8. Confirm the PR merged and report its URL and merge commit. Only then, if no work or questions remain, call `t3_thread_organize` with `action: "settle"` for this thread.

For failed checks, conflicts or required branch updates, follow [RECOVERY.md](RECOVERY.md). When stopping for the user, call `unwatch_pull_request` if watching and report the PR link, what you tried and what needs attention.
