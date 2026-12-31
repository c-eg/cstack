---
name: orchestrate
description: "Turn tickets into reviewed pull requests, one T3 Code thread per ticket."
disable-model-invocation: true
---

Invoking `orchestrate` authorises one T3 Code thread, worktree, branch and PR per ticket. Stop before merging.

## Plan the stack

Fetch the default branch, the supplied parent or spec and all its open tickets. Launch only those tickets or the user's agreed fixes. Defer work blocked externally. Suggest `/implement` for one small change.

Map blockers. Inspect shared files and interfaces, assign ownership and sequence conflicting edits. List tickets deferred for human decisions, cycles or missing resources. Show the merge order and explain how many can run at once. Proceed without confirmation.

Track each ticket's thread ID and link, worktree, base and head branches and SHAs, checks and PR here. On restart reconcile tickets with `t3_thread_list`, `t3_thread_read`, Git and PRs. Resume existing work.

## Run ready tickets

Inherit the caller's model. Resolve requested overrides via `orchestrator_capabilities` and `modelSelection` (effort in `options`). Report unavailable settings or exhausted quota. Use only authorised fallbacks, including during review.

Start one top-level thread per ready ticket using `t3_thread_launch` with a stable per-ticket `clientRequestId` and `notifyOnCompletion: true`. Set `workspaceStrategy` to `type: "worktree"` with a unique `branch`.

- Independent tickets use the fetched default (e.g. `origin/main`) as `baseRef` with `startFromOrigin: true`.
- Dependants use their blocker's local branch with `startFromOrigin: false`. Restack multiple blockers in dependency order first. Record each actual predecessor as the PR base. If A and B block C, base B on A and C on B.

Start `message` with `/implement` for Claude Code or `$implement` for Codex, then this brief.

> Start with a fresh context window. Confirm `implement` loaded or read and follow its installed `SKILL.md`. Stop and report if missing. Implement [ticket link or fix, acceptance criteria] on [branch] from [base and SHA]. Respect [neighbouring owners and interfaces]. Commit locally. Leave publication to me. Use `t3_thread_send` to [coordinator thread ID] immediately for blockers, questions or interface changes. After all reviews and fixes, send the final head SHA, checks and risks the same way, including on follow-ups.

## Coordinate without polling

On each wake, check unfinished threads once with `t3_thread_list`. Inspect waiting, failed or inactive threads with `t3_thread_read`. Relay decisions and interface changes via `t3_thread_send`, unblock threads in place and continue independent work.

Start dependants once all blockers have final reports, verified heads, passing checks and no pending reviews or background work, regardless of tracker status.

Only first runs get a best-effort notification. Before yielding with unanswered follow-ups or a suspected stall, use one bounded `t3_thread_wait` with `untilDelegatedWorkSettled: true`. On timeout inspect activity and pending questions. Report outstanding threads and yield for messages without looping.

## Check and publish

If the Skill tool is unavailable, read and follow the installed `SKILL.md` for `cross-review` and `pr` at their respective steps.

1. Once all runnable tickets pass, merge their heads in order in a temporary detached worktree from the fetched default. Run full project checks there. Route failures and conflicts to owning threads. Rebuild and retest before publishing. Hold blocked tickets and their dependants.
2. Call the Skill tool with "cross-review" in report-only mode for each ticket and the combined result. Supply the brief, absolute worktree path and pinned SHAs. Require reviewers to work there, confirm a clean checkout at the expected head and inspect `git -C <path> diff --binary <base-sha> <head-sha>`. Reject approvals for empty or mismatched diffs.
3. Send verified findings to owning threads. Restack after fixes, rebuild and repeat affected checks and reviews with prior findings and objections, up to five rounds unless overridden. Report unresolved findings or unavailable reviewers.
4. Call the Skill tool with "pr" for each body. Include ticket and merge order. Open or update PRs in order. Give `pull_request_create` the recorded `head` and `base` branch names. Link each PR to its ticket thread and verify its base, head and ticket-only diff.
5. Return a short table of ticket, thread link, PR, checks and merge order. Include blocked tickets, review gaps and combined results. Follow it with only the decisions the user must make.

## Restacking

When a parent changes, replay each descendant's own commits in order with `git rebase --onto <new-base> <saved-old-base>` in its clean, idle worktree. Verify the diff, update recorded bases and heads and rerun checks. For published branches, pin `--force-with-lease` to the last verified remote head.

## Only on a later explicit merge request

1. Before each squash in order, use `pull_request_read` to verify `baseBranch` is the default and `headSha` matches the approved, recorded head. Stop for drafts, holds like `needs-testing`, requested changes, unresolved review threads or unverifiable status.
2. Check the current head against workflows and branch rules. Require every expected check, including optional jobs, to pass or be skipped by design. Missing or incomplete results never count as passing. While awaiting CI or approval, call `watch_pull_request` once with `until: "merged"`, yield and recheck on notification.
3. Pass the verified SHA as `expectedHeadSha` to `pull_request_merge` with `method: "squash"`. Confirm that head merged before continuing.
4. Fetch the new default, restack direct children onto it and replay their descendants. Verify direct children now target the default. Retarget if needed through a permitted host tool (`pull_request_update` cannot change bases). Stop if unavailable or unverified. Recheck diffs and fresh CI before the next squash.
5. Settle finished threads with `t3_thread_organize` and remove only your temporary integration worktree.
