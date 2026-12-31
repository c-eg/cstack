# Working on cstack

Keep each skill directly in `skills/<name>/` with a `SKILL.md` and `agents/openai.yaml`. Follow [the invocation guide](./.agents/invocation.md) when choosing triggers, setting metadata or calling another skill.

## Adding or changing a skill

Add a row linking its name to `SKILL.md` in [the main index](./README.md) with its invocation mode and a one-line description.

Keep the steps in `SKILL.md` short. Tell every subagent to start with a fresh context window. Avoid em dashes throughout the repo.

Run `npm ci` once, then `npm run check-frontmatter`.
