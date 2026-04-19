#!/bin/bash

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SKILL="relationship-os"

link_file() {
  local target="$1"
  local dest="$2"
  mkdir -p "$(dirname "$dest")"
  rm -f "$dest"
  ln -s "$target" "$dest"
}

install_for_agent() {
  local agent_dir="$1"
  local base="$ROOT/$agent_dir/skills/$SKILL"

  link_file "../../../.project/skills/$SKILL/SKILL.md" "$base/SKILL.md"
  link_file "../../../../.project/skills/$SKILL/references/schema.md" "$base/references/schema.md"
  link_file "../../../../.project/skills/$SKILL/references/quality-checklist.md" "$base/references/quality-checklist.md"
  link_file "../../../../.project/skills/$SKILL/assets/person.md" "$base/assets/person.md"
  link_file "../../../../.project/skills/$SKILL/assets/raw.md" "$base/assets/raw.md"
  link_file "../../../../.project/skills/$SKILL/scripts/lint.sh" "$base/scripts/lint.sh"
}

echo "Installing Relationship OS agent skill links..."

install_for_agent ".agents"
install_for_agent ".claude"
install_for_agent ".codex"
install_for_agent ".hermes"
install_for_agent ".openclaw"

echo "Done."
