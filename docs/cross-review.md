## What it does

`cross-review` asks models that didn't write the code to check it against the original request and the project's standards. They all read the same version. Only the agent you asked makes changes, and it waits for every reviewer before editing.

## When to reach for it

Type `/cross-review` in Claude Code (`/cstack:cross-review` with the plugin) or `$cross-review` in Codex. The agent can also start it when you ask for another model's opinion or for reviewers to agree on fixes. “Review this branch” on its own stays an ordinary review.

| What you want | What to say |
| --- | --- |
| One reviewer at a particular effort | “Get Astra at extra high effort to review and fix what you both agree on.” |
| A shorter review | “Get Opus and Neon to review. Stop after two rounds.” |
| A recommendation before any edits | “Ask Neon what we should change. Wait for my approval.” |

## Prerequisites

Run this in T3 Code with access to the reviewers you want and the [two-axis `code-review` skill](https://github.com/mattpocock/skills/blob/main/docs/engineering/code-review.md). If the original request lives outside the conversation, include the issue or brief so the reviewers know what you intended.

## What counts as agreement

One round gives every reviewer a look at the same change, including uncommitted edits and new files. The agent checks each finding against the code. If it disagrees, the reviewer gets the objection and the evidence next round.

An approval applies only to the version the reviewer saw. If the fifth round prompts another fix, the report tells you that fix hasn't been reviewed. The default limit is five rounds, and the review ends sooner when everyone agrees or only rare cases remain.

## Common questions

**Who reviews if I don't name anyone?**

- If Claude wrote the change, Astra and Neon review.
- If Codex wrote the change, Opus and Neon review.

Naming reviewers overrides the default pair. For example, if Sonnet wrote the change, you can ask for Opus alone. If Opus wrote it, the agent tells you it skipped Opus and leaves the choice of a replacement to you.

**Can I get advice without changing the code?**

Yes. Ask for opinions only or say you want to approve any changes first. You get one read-only round and a recommendation.

**What if a reviewer runs out of quota?**

The agent tells you who dropped out and continues with the remaining reviewers. It needs your permission to retry. An unavailable reviewer never counts as an approval.

## It's working if

- You can see which models read the final change and which fixes came after their last look.
- You can tell why the agent rejected a suggestion and which disagreements still need your decision.
- The report names the checks run on the final version and their results.

## Where it fits

Use this [engineering skill](https://github.com/c-eg/cstack/blob/main/README.md#model-invoked) once you have a diff. It borrows the Standards and Spec criteria from `code-review` and ends with the review report. Opening or merging a pull request is a separate step.
