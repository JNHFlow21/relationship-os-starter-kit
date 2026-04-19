# Repository Guidelines

Codex entry point for `relationship_os`. Read `PROJECT.md` first; it is the canonical protocol for this flat personal CRM.

## Structure

- `raw/`: original source material.
- `people/`: standardized person profiles and relationship graph nodes.
- `index.md`: navigation.
- `log.md`: operation history.
- `.project/skills/relationship-os/`: shared project skill source.
- `.agents/`, `.claude/`, `.codex/`, `.hermes/`, `.openclaw/`: agent skill mirrors via symlink.

## Commands

- `bash scripts/lint.sh`: validate structure, skill symlinks, frontmatter, required sections, index coverage, and wikilinks.

## Rules

- Do not invent private contact details.
- Keep raw source text unchanged.
- Standardize every repeatable workflow through the project skill.
- Use templates in `.project/skills/relationship-os/assets/`.
- Do not add frontmatter fields without updating `PROJECT.md`, `references/schema.md`, and `scripts/lint.js`.
- Keep the system flat: if a detail belongs anywhere, it belongs on a person page.
- Run `bash scripts/lint.sh` before claiming completion.
