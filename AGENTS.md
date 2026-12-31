# Working on cstack

Keep each skill directly in `skills/<name>/` with a `SKILL.md` and `agents/openai.yaml`. Follow [the invocation guide](./.agents/invocation.md) when choosing triggers, setting metadata or calling another skill.

## Adding or changing a skill

- Link its name to `SKILL.md` under the right invocation heading in [the main index](./README.md). Give each entry one line.
- List its directory in `.claude-plugin/plugin.json` under `skills`.

Keep the steps in `SKILL.md` short. Tell every subagent to start with a fresh context window. Avoid em dashes throughout the repo.

Run `npm ci` once, then `npm run check-frontmatter`. After editing a plugin manifest, run `claude plugin validate . --strict`.
