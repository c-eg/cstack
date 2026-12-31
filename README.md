# cstack

A collection of reusable skills for AI coding agents, covering multi-model code review, ticket-to-PR orchestration, and branch shipping.

## Skills

| Skill | Invocation | Description |
| --- | --- | --- |
| **[cross-review](./skills/cross-review/SKILL.md)** | Model-invoked | Ask other models to review a change and agree on verified fixes across rounds. |
| **[orchestrate](./skills/orchestrate/SKILL.md)** | User-invoked | Turn tickets into reviewed pull requests, one T3 Code thread and worktree per ticket. |
| **[ship](./skills/ship/SKILL.md)** | User-invoked | Open or update the current branch's PR, then squash-merge it once CI passes. |

- **User-invoked** skills only run when you invoke them explicitly by name.
- **Model-invoked** skills can be invoked by name or triggered automatically from a plain-language request.

### How they fit together

- **orchestrate** plans a ticket stack, spins up isolated T3 Code threads and worktrees, runs **cross-review** on each ticket and the combined result, opens PRs in merge order, and only squash-merges on a later explicit request. Requires installed `implement` and `pr` skills alongside `cross-review`.
- **cross-review** delegates read-only review rounds to other model families (Opus, Astra, and Neon by default, excluding the writer's family) using an installed `code-review` skill's criteria. It runs one read-only round for opinions-only requests, or iterates on verified fixes until reviewers agree (up to five rounds by default).
- **ship** pushes the current branch, opens or updates its PR (using an installed `pr` skill for the body), watches CI without polling, handles retries or rebases via [RECOVERY.md](./skills/ship/RECOVERY.md), and squash-merges once every check passes.

## Installing

### With Loadout (recommended)

[Loadout](https://github.com/c-eg/loadout) is an open-source desktop manager for AI skills and an easy way to install and keep `cstack` up to date:

- **Install from GitHub**: paste `https://github.com/c-eg/cstack` into Loadout, inspect the files, and pick which AI tools receive a copy.
- **Sync across AI tools**: enable or disable skills per tool (Claude Code, OpenAI Codex, Cursor, GitHub Copilot, Gemini CLI, Google Antigravity, Devin / Windsurf, and OpenCode) from one local library.
- **Safe updates**: check for updates on a schedule or on demand using one-way copies instead of symlinks. Loadout asks before overwriting locally modified skills.

### Manual install

Each skill lives in its own folder under [`skills/`](./skills/). Copy the `skills/<name>/` folders you need into your AI tool's skills directory (for example `~/.claude/skills` or `~/.agents/skills`), and make sure any companion skills they depend on are installed too (`code-review` for `cross-review`, `pr` for `ship`, and `implement`, `pr`, and `cross-review` for `orchestrate`).

## Contributing

Keep each skill in `skills/<name>/` with a `SKILL.md` and `agents/openai.yaml`. See [AGENTS.md](./AGENTS.md) and [the invocation guide](./.agents/invocation.md) for conventions and metadata rules.

Validate skill frontmatter locally:

```sh
npm ci
npm run check-frontmatter
```

## License

[MIT](./LICENSE)
