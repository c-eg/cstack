## What it does

`orchestrate` takes a parent issue, a spec with tickets or a list of agreed fixes and gives each ticket its own T3 Code thread, worktree, branch and pull request. You can review each change separately and see whether they pass together.

You get the PRs in merge order. They stay open for your review.

## When to reach for it

Type `/orchestrate` in Claude Code (`/cstack:orchestrate` with the plugin) or `$orchestrate` in Codex. Only you can start it. The command authorises the agent to start threads and open PRs after showing you the plan.

| What you want | What to use |
| --- | --- |
| One small change in this thread | `implement` |
| Subagents to build a whole spec on one integration branch | `implement-spec` |
| A separate thread and reviewable PR for each ticket | `orchestrate` |

## Prerequisites

Use T3 Code with access to the tickets, a Git remote you can push to and permission to open PRs. Each worker needs `implement` and its `tdd` and `code-review` skills. The coordinating thread needs `pr` and `cross-review`.

## Reading the stack

Suppose you want to save a filter, expose it through an API and add a picker. Each PR targets the branch that gives it what it needs.

| Merge order | Change | PR base |
| --- | --- | --- |
| 1 | Store saved filters | `main` |
| 2 | List saved filters through the API | Storage branch |
| 3 | Show the filter picker | API branch |

The picker diff only shows the UI. If review changes the storage format, the agent replays the API and picker changes on the corrected code and tests the stack again. An unrelated fix can run alongside all three on its own branch from `main`.

## Common questions

**How do I know what's running and what needs me?**

Ask for status at any point. The final table links each ticket to its thread and PR, with checks and merge order. Below it you'll see any decisions that still need your input.

**Will every thread use `implement`?**

Yes. Each thread gets an explicit invocation and instructions to read the installed skill if the command arrives as plain text. A missing skill blocks that ticket.

**What if my reviewer runs out of quota?**

The agent reports who dropped out and whether anyone reviewed the final version. To authorise a fallback, add “If Opus runs out of quota, use Neon” to your request.

**Can I ask for the whole stack to merge later?**

Yes. Ask the coordinating thread to squash and merge the stack. Each squash creates a new commit. The agent replays only the next ticket's changes on that commit, checks the diff and waits for fresh checks. It settles finished threads after merging.

## It's working if

- A dependent ticket starts when its blocker has a checked commit, even if the issue is still open.
- You can review each PR without reading the same changes twice.
- You get a test result for the combined code as well as checks for each branch.

## Where it fits

`orchestrate` takes agreed tickets through [cross-review](https://github.com/c-eg/cstack/blob/main/docs/cross-review.md) and leaves you the PRs. Use [ship](https://github.com/c-eg/cstack/blob/main/docs/ship.md) yourself for a single unstacked PR targeting the default branch. See the [skill index](https://github.com/c-eg/cstack/blob/main/README.md) for the other commands.
