---
name: orchestrate
description: "Turn tickets into reviewed pull requests, one T3 Code thread per ticket."
disable-model-invocation: true
---

Invoking `orchestrate` authorises one T3 Code thread, worktree, branch and PR per ticket. Stop before merging.

## Plan the stack

Fetch the default branch, parent or spec and every open ticket. Treat agreed fixes as tickets. Suggest `/implement` for one small change.

Map blockers. Inspect shared files and interfaces, assign ownership and sequence conflicting edits. List tickets deferred for human decisions, cycles or missing resources. Show the merge order and explain how many can run at once. Proceed without confirmation.

Record each ticket's thread ID and link, worktree, branch, base and head SHAs, checks and PR in this thread. On restart, reconcile tickets with `t3_thread_list`, `t3_thread_read`, Git and PRs. Resume existing work.

## Run ready tickets

Inherit the caller's model. Resolve requested overrides via `orchestrator_capabilities` and `modelSelection` (effort in `options`). Report unavailable settings or exhausted quota. Use only authorised fallbacks, including during review.

Start one top-level thread per ready ticket using `t3_thread_launch` with a stable per-ticket `clientRequestId` and `notifyOnCompletion: true`. Set `workspaceStrategy` to `type: "worktree"` with a unique `branch`.

- Independent tickets use the fetched default (e.g. `origin/main`) as `baseRef` with `startFromOrigin: true`.
- Dependants use their blocker's local branch with `startFromOrigin: false`. Restack multiple blockers into one chain first.

Start `message` with `/implement` for Claude Code or `$implement` for Codex, then this brief.

> Start with a fresh context window. Confirm `implement` loaded or read and follow its installed `SKILL.md`. Stop and report if missing. Implement [ticket link or fix, acceptance criteria] on [branch] from [base and SHA]. Respect [neighbouring owners and interfaces]. Flag blockers and interface changes immediately. Commit locally. Leave publication to me. Report head SHA, checks, review and risks.

On completion, verify the commit and checks. Launch dependants when all blockers pass, regardless of tracker status. Relay decisions and interface changes via `t3_thread_send`. Only the first run triggers a notification, so ask follow-ups to message you back. End the turn when waiting. Never poll.

If stalled or failed, read the thread's activity, supply missing context and resume in place. Report persistent blockers. Continue independent work.

## Check and publish

1. Once all runnable tickets pass, create a temporary detached worktree from the fetched default. Merge the heads there in order and run the full project checks. Send conflicts and failures to the owning threads. Rebuild and retest until green or blocked.
2. Call the Skill tool with "cross-review" on each ticket's diff and the combined result. Supply the brief, worktree paths and exact SHAs. Apply fixes on owning branches, restack, rebuild the combined result and repeat affected checks and reviews.
3. Call the Skill tool with "pr" for each body. Include ticket and merge order. Open or update PRs in order. Give `pull_request_create` the ticket's `head` and explicit `base` (default branch name or direct blocker's branch). Link each PR to its ticket thread and verify its diff contains only that ticket.
4. Return a short table of ticket, thread link, PR, checks and merge order. Include blocked tickets, review gaps and combined results. Follow it with only the decisions the user must make.

## Restacking

When a parent changes, replay each descendant's own commits in order with `git rebase --onto <new-base> <saved-old-base>` in its clean, idle worktree. Verify the diff, update SHAs and rerun checks. For published branches, pin `--force-with-lease` to the last verified remote head.

Only on a later explicit merge request, squash approved, green PRs in order. After each squash, fetch the new default, retarget direct dependants to it and restack from their saved bases. Recheck before continuing. After merging, settle finished threads with `t3_thread_organize` and remove only your temporary integration worktree.
