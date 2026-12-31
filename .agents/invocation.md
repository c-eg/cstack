# Who can start a skill?

Use `<name>` from `skills/<name>/` as the `name` in `SKILL.md` frontmatter. Give the skill a `description` and set `interface.display_name` and `interface.short_description` in `agents/openai.yaml`.

## User-invoked

Choose this when only the user should start the skill. Write a one-line description for the person picking a command. Set `disable-model-invocation: true` in the frontmatter and `policy.allow_implicit_invocation: false` in the YAML file.

## Model-invoked

Choose this when a plain-language request or another skill should trigger it. Describe the requests that distinguish it from nearby skills. Omit `disable-model-invocation` and the YAML `policy` block. Users can still invoke it by name.

## Calling another skill

For a model-invoked dependency, write `Call the Skill tool with "skill-name".` Use one call per skill. If a step needs a user-invoked skill, tell the user how to run it.
