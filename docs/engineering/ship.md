## What it does

`ship` takes the current branch from finished work to a merged pull request. Invoking it gives the agent permission to push, open or update that one PR, then squash and merge it once CI passes.

The checks have to cover the **current commit**. Push a fix or rebase the branch and the previous green build no longer counts.

## When to reach for it

Type `/ship` in Claude Code (`/cstack:ship` with the plugin) or `$ship` in Codex. Only you can start it.

| What you want | What to use |
| --- | --- |
| A review from multiple models | Run [cross-review](https://github.com/c-eg/cstack/blob/main/docs/engineering/cross-review.md) first |
| A PR to leave open for review | Ask to open a PR with `/pr` |
| A squash merge as soon as the branch is ready | Run `/ship`, even if the PR is already open |

## Prerequisites

Check out a branch that can go straight into the default branch. The agent needs the [pr](https://github.com/mattpocock/skills/blob/main/docs/engineering/pr.md) skill to write the body and permission to push, read and rerun CI, and squash and merge.

## Why green checks can still mean waiting

A required summary job might only appear after the tests finish. Even if every visible check is green, `ship` waits for the whole workflow, including optional jobs. It only uses auto-merge if the required checks cover all of CI.

In T3 Code the turn ends while CI runs. A notification brings the agent back to the same PR.

## Common questions

**CI failed. Do I need to ask for a fix?**

- If the change broke a check, the agent fixes it and pushes again.
- If a job looks flaky or unrelated, the agent tells you and retries it once. A second failure comes back to you.

The agent has three attempts in total, counting fixes, reruns and rebases.

**What if the branch conflicts with `main`?**

The agent rebases onto the latest default branch and checks the result. If resolving a conflict needs a decision about which behaviour to keep, it asks you.

**Will it mark my draft ready?**

No. Drafts, holds like `needs-testing` and stacked branches stop the run. Requested changes and unresolved review comments come back to you too.

## It's working if

- An existing PR keeps its number and gains the latest changes.
- You can see which job failed and whether its second run passed.
- A successful run ends with a link to the merged PR and the merge commit. T3 Code settles the thread only when nothing is left to do.

## Where it fits

`ship` is the last step after implementation and any review you choose to run. It uses `pr` for the body. See the [engineering skills](https://github.com/c-eg/cstack/blob/main/skills/engineering/README.md) for the rest of the workflow.
