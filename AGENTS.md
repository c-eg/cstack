# Working on cstack

Keep each skill in `skills/engineering/<name>/` with a `SKILL.md` and `agents/openai.yaml`. Follow [the invocation guide](./.agents/invocation.md) when choosing triggers, setting metadata or calling another skill.

## Adding or changing a skill

- Link its name to `SKILL.md` under the right invocation heading in both [the main index](./README.md) and [the engineering index](./skills/engineering/README.md). Give each entry one line.
- List its directory in `.claude-plugin/plugin.json` under `skills`.
- Write `docs/engineering/<name>.md` for someone deciding when to use it. Start with “What it does” and “When to reach for it”. Add prerequisites and the skill's key idea where useful, then “Common questions”, “It's working if” and “Where it fits”. Use absolute `https://github.com/c-eg/cstack/blob/main/...` links on docs pages.

Keep the steps in `SKILL.md` short. Tell every subagent to start with a fresh context window. Avoid em dashes throughout the repo.

Run `npm ci` once, then `npm run check-frontmatter`. After editing a plugin manifest, run `claude plugin validate . --strict`.
