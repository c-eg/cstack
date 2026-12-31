---
name: cross-review
description: "Use only for cross-model code review ('get Astra to review', 'ask Opus and Neon for their opinions') or when asked to agree on fixes with reviewers ('until you're all happy'). Skip ordinary code reviews."
---

For opinions only or “don't change anything without my approval”, run one read-only round and recommend what to do. Otherwise cap the review at 5 rounds unless overridden.

By default, take Opus (Claude, `claudeAgent`), Astra (GPT, `codex`) and Neon (Gemini Neon, `antigravity`) and exclude the writer's family. If the user names reviewers, use only those. Flag and skip any model that wrote the change.

Resolve current model IDs with T3 Code's `orchestrator_capabilities`. Use its `search` for requested models missing from the shortlist. Set requested effort in `target.options`. Report unavailable reviewers or settings without substituting. On quota exhaustion, name the reviewer and continue without them. Retry only with permission. If none remain, report the review as incomplete.

Pin the requested base SHA or the merge base with the target branch. Call the Skill tool with "code-review". If the name is ambiguous or the tool is unavailable, read the installed two-axis skill directly. Take only its Standards and Spec criteria. Skip its setup and delegation.

Each round, launch parallel `delegate_task` calls, one per reviewer (role `review`, shared checkout, explicit `target.driverKind` and `target.model`). Send the criteria, original brief or issue, base and HEAD SHAs, prior findings, fixes and objections. Include this instruction in every task.

> Start with a fresh context window. Stay read-only and work without subagents. Review `git diff --binary <base-sha>` (including staged and unstaged edits) and read every file listed by `git ls-files --others --exclude-standard`. Address objections. Cite evidence for each finding or explicitly approve this version.

Wait for every reviewer to report or fail. Verify each finding against the code. For report-only requests, go straight to the report. Otherwise make the verified fixes yourself. Send objections with evidence back to the reviewer next round.

Every edit resets approvals. Repeat until you and the remaining reviewers agree, only rare cases remain or the cap is reached. Run relevant checks on the final version.

Briefly report rounds used, who approved the final version, fixes, rejections and reasons, unresolved disagreements, decisions for the user, unreviewed edits and final check results. Never open or merge a PR.
