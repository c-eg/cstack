# Failed checks and rebases

Count each fix, rebase or job retry towards a limit of three attempts across all notifications. Stop and report before a fourth attempt.

For a failed check, inspect the output (`ci_logs` in T3 Code) before deciding what to do.

- **The change broke a check.** Fix the cause, rerun relevant local checks and commit the fix.
- **The failure looks flaky or unrelated.** Tell the user which job failed and why you're retrying it. Rerun that job once (`ci_rerun` in T3 Code). Report the outcome even if it passes. If it fails again, stop.
- **The PR conflicts or must be up to date.** Rebase onto the freshly fetched default branch. If the intended resolution is unclear, abort the rebase and ask. Rerun relevant checks. For the next push use `--force-with-lease` pinned to the PR head you inspected. Stop if the lease fails.

If the initial local checks failed, finish them and resume at step 4. Otherwise push fixes or rebased commits to the same branch once local checks pass. After any push or CI rerun, return to step 5 with fresh results for the current head.
