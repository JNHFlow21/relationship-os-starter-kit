# Relationship OS Operating Protocol

This file is the canonical protocol for `relationship_os`, a flat personal Obsidian + Claude Code CRM centered on one question: who should I follow up with next, and why.

Related entry files: [[AGENTS]], [[CLAUDE]], [[CODEX]], [[HERMES]], [[OPENCLAW]], [[index]], [[log]].

## Authority

1. `PROJECT.md` is the single source of truth.
2. Agent-specific files are entry points only and must point back here.
3. The shared project skill lives at `.project/skills/relationship-os/SKILL.md`.
4. `.agents/`, `.claude/`, `.codex/`, `.hermes/`, and `.openclaw/` skill entries must be symlinks to the shared skill source.
5. Run `bash scripts/lint.sh` before claiming a project change is complete.

## Directory Contract

- `raw/`: original self-introductions or imported source material. Do not rewrite source body text.
- `people/`: one standardized Markdown profile per person. This is the whole working database.
- `index.md`: navigation for every important note.
- `log.md`: append one dated entry for every meaningful change.
- `scripts/`: project validation utilities.
- `.project/skills/relationship-os/`: shared project skill source.

There are intentionally no separate `interactions/`, `opportunities/`, `introductions/`, `companies/`, or `wiki/` directories. If a fact matters, put it on the relevant person page. If it does not matter enough to live on a person page, it does not belong in the system yet.

## Naming Rules

- Raw: `raw/YYYYMMDD_来源_主题.md`
- Person: `people/姓名.md`

Use short, readable Chinese filenames. Avoid slashes, colons, and overly long titles.

## Link Rules

- Wikilinks target the filename stem only, without directory and without `.md`.
- Person links use `[[姓名]]`.
- Every active person page should link back to `[[我]]`.
- Person pages should include at least one other valid internal relationship link when such a link is known.
- `index.md` must link to every `people/` file.

## Standard Properties

Frontmatter is a fixed contract, not a freeform note area. Quote strings that contain colons, brackets, links, or Chinese punctuation.

Raw frontmatter:
```yaml
title: ""
source: ""
captured: YYYY-MM-DD
processed: false
people: []
```

Person frontmatter:
```yaml
name: ""
aliases: []
city: ""
relationship: "contact"
status: "active"
offers: []
needs: []
last_contacted: YYYY-MM-DD
next_action: ""
source: ""
created: YYYY-MM-DD
updated: YYYY-MM-DD
```

Allowed enum values live in `.project/skills/relationship-os/references/schema.md`.

## Owner Node

This is a personal CRM, so the graph must have one central owner node: `people/我.md`.

- Use `[[我]]` as the center of the graph, not the user's legal name.
- Every active person profile should link back to `[[我]]`.
- A person page should answer, in one place: who they are, what they want, how they relate to me, who they connect to, and what I should do next.
- Do not create separate pages just to store a conversation, an opportunity, or an introduction. Summarize the durable fact on the relevant person page.

## Workflows

Import person:
1. Capture or identify the source material.
2. Save original text to `raw/` if it does not already exist.
3. Create or update exactly one profile in `people/` using the person template.
4. Normalize relationship, status, offers, needs, and next action.
5. Add relationship links only when they are grounded in the source or stated as a recommendation.
6. Update `index.md` and append `log.md`.
7. Run `bash scripts/lint.sh`.

Update person:
1. Read `index.md` and relevant `people/` files.
2. Write durable updates back onto the person page: relationship notes, link suggestions, `last_contacted`, and `next_action`.
3. If another person should be linked, update that relationship where needed.
4. Update `log.md` and run `bash scripts/lint.sh`.

## Completion Gate

Do not say work is complete until `bash scripts/lint.sh` has just passed.
