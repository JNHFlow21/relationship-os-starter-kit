$ErrorActionPreference = "Stop"

$Root = Split-Path -Parent $PSScriptRoot
$Skill = "relationship-os"

function New-RelativeSymlink {
  param(
    [string]$Path,
    [string]$Target
  )

  $Parent = Split-Path -Parent $Path
  New-Item -ItemType Directory -Force -Path $Parent | Out-Null
  if (Test-Path $Path) {
    Remove-Item -Force $Path
  }
  New-Item -ItemType SymbolicLink -Path $Path -Target $Target | Out-Null
}

function Install-ForAgent {
  param([string]$AgentDir)

  $Base = Join-Path $Root "$AgentDir\skills\$Skill"

  New-RelativeSymlink -Path "$Base\SKILL.md" -Target "..\..\..\.project\skills\$Skill\SKILL.md"
  New-RelativeSymlink -Path "$Base\references\schema.md" -Target "..\..\..\..\.project\skills\$Skill\references\schema.md"
  New-RelativeSymlink -Path "$Base\references\quality-checklist.md" -Target "..\..\..\..\.project\skills\$Skill\references\quality-checklist.md"
  New-RelativeSymlink -Path "$Base\assets\person.md" -Target "..\..\..\..\.project\skills\$Skill\assets\person.md"
  New-RelativeSymlink -Path "$Base\assets\raw.md" -Target "..\..\..\..\.project\skills\$Skill\assets\raw.md"
  New-RelativeSymlink -Path "$Base\scripts\lint.sh" -Target "..\..\..\..\.project\skills\$Skill\scripts\lint.sh"
}

Write-Host "Installing Relationship OS agent skill links..."

Install-ForAgent ".agents"
Install-ForAgent ".claude"
Install-ForAgent ".codex"
Install-ForAgent ".hermes"
Install-ForAgent ".openclaw"

Write-Host "Done."
