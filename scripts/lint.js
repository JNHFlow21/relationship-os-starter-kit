#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const skillName = "relationship-os";
const sharedSkill = `.project/skills/${skillName}/SKILL.md`;
const agents = [".agents", ".claude", ".codex", ".hermes", ".openclaw"];
const exposedSkillFiles = [
  "references/schema.md",
  "references/quality-checklist.md",
  "assets/person.md",
  "assets/raw.md",
  "scripts/lint.sh",
];

const requiredRootFiles = ["PROJECT.md", "AGENTS.md", "CLAUDE.md", "CODEX.md", "HERMES.md", "OPENCLAW.md", "index.md", "log.md"];
const requiredDirs = ["raw", "people", "scripts", ".project/skills/relationship-os"];

const schemas = {
  raw: {
    dir: "raw",
    fields: ["title", "source", "captured", "processed", "people"],
  },
  person: {
    dir: "people",
    fields: ["name", "aliases", "city", "relationship", "status", "offers", "needs", "last_contacted", "next_action", "source", "created", "updated"],
    enums: {
      relationship: ["self", "contact", "friend", "customer", "partner"],
      status: ["active", "watching", "paused"],
    },
    sections: ["一句话介绍", "我与TA", "TA能提供什么", "TA正在寻找什么", "可链接给谁", "关系记录", "下一步", "备注"],
  },
};

function abs(relativePath) {
  return path.join(root, relativePath);
}

function exists(relativePath) {
  return fs.existsSync(abs(relativePath));
}

function read(relativePath) {
  return fs.readFileSync(abs(relativePath), "utf8");
}

function listMd(dir) {
  const dirPath = abs(dir);
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter((name) => name.endsWith(".md")).sort();
}

function parseFrontmatter(text) {
  if (!text.startsWith("---\n")) return null;
  const end = text.indexOf("\n---\n", 4);
  if (end === -1) return null;
  return text.slice(4, end);
}

function parseScalar(frontmatter, key) {
  if (!frontmatter) return null;
  const match = frontmatter.match(new RegExp(`^${key}:\\s*(.*)$`, "m"));
  if (!match) return null;
  return match[1].trim().replace(/^["']|["']$/g, "");
}

function parseKeys(frontmatter) {
  if (!frontmatter) return [];
  return frontmatter
    .split("\n")
    .map((line) => line.match(/^([A-Za-z0-9_-]+):/))
    .filter(Boolean)
    .map((match) => match[1]);
}

function parseWikiLinks(text) {
  const links = [];
  const cleaned = text.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]+`/g, "");
  let index = 0;
  while (index < cleaned.length) {
    const start = cleaned.indexOf("[[", index);
    if (start === -1) break;
    const end = cleaned.indexOf("]]", start + 2);
    if (end === -1) break;
    const target = cleaned.slice(start + 2, end).split("|")[0].split("#")[0].trim().replace(/\.md$/i, "");
    links.push(target);
    index = end + 2;
  }
  return links;
}

function collectNotes() {
  const notes = new Map();
  for (const file of requiredRootFiles) {
    if (exists(file)) notes.set(path.basename(file, ".md"), file);
  }
  for (const dir of ["raw", "people"]) {
    for (const file of listMd(dir)) {
      notes.set(path.basename(file, ".md"), path.join(dir, file));
    }
  }
  return notes;
}

const issues = [];

for (const file of requiredRootFiles) {
  if (!exists(file)) issues.push(`missing root file: ${file}`);
}

for (const dir of requiredDirs) {
  if (!exists(dir) || !fs.statSync(abs(dir)).isDirectory()) {
    issues.push(`missing directory: ${dir}`);
  }
}

if (!exists(sharedSkill)) {
  issues.push(`missing shared skill: ${sharedSkill}`);
} else {
  const skillText = read(sharedSkill);
  const frontmatter = parseFrontmatter(skillText);
  const keys = parseKeys(frontmatter);
  if (!frontmatter) issues.push(`${sharedSkill} missing frontmatter`);
  if (parseScalar(frontmatter, "name") !== skillName) issues.push(`${sharedSkill} name must be ${skillName}`);
  const description = parseScalar(frontmatter, "description");
  if (!description || !description.startsWith("Use when")) issues.push(`${sharedSkill} description must start with "Use when"`);
  const unexpected = keys.filter((key) => !["name", "description"].includes(key));
  if (unexpected.length) issues.push(`${sharedSkill} frontmatter has unsupported keys: ${unexpected.join(", ")}`);
}

for (const agent of agents) {
  const skillPath = path.join(root, agent, "skills", skillName, "SKILL.md");
  if (!fs.existsSync(skillPath)) {
    issues.push(`missing agent skill link: ${path.relative(root, skillPath)}`);
    continue;
  }
  if (!fs.lstatSync(skillPath).isSymbolicLink()) {
    issues.push(`${path.relative(root, skillPath)} must be a symlink`);
    continue;
  }
  const target = fs.readlinkSync(skillPath);
  if (target !== `../../../.project/skills/${skillName}/SKILL.md`) {
    issues.push(`${path.relative(root, skillPath)} points to ${target}, expected ../../../.project/skills/${skillName}/SKILL.md`);
  }

  for (const exposedFile of exposedSkillFiles) {
    const filePath = path.join(root, agent, "skills", skillName, exposedFile);
    if (!fs.existsSync(filePath)) {
      issues.push(`missing agent skill resource link: ${path.relative(root, filePath)}`);
      continue;
    }
    if (!fs.lstatSync(filePath).isSymbolicLink()) {
      issues.push(`${path.relative(root, filePath)} must be a symlink`);
      continue;
    }
    const targetPath = fs.readlinkSync(filePath);
    const expected = `../../../../.project/skills/${skillName}/${exposedFile}`;
    if (targetPath !== expected) {
      issues.push(`${path.relative(root, filePath)} points to ${targetPath}, expected ${expected}`);
    }
  }
}

for (const schema of Object.values(schemas)) {
  for (const file of listMd(schema.dir)) {
    const relativePath = path.join(schema.dir, file);
    const text = read(relativePath);
    const frontmatter = parseFrontmatter(text);
    if (!frontmatter) {
      issues.push(`${relativePath} missing frontmatter`);
      continue;
    }

    for (const field of schema.fields) {
      if (!new RegExp(`^${field}:`, "m").test(frontmatter)) {
        issues.push(`${relativePath} missing field: ${field}`);
      }
    }

    for (const [field, allowed] of Object.entries(schema.enums || {})) {
      const value = parseScalar(frontmatter, field);
      if (value && !allowed.includes(value)) {
        issues.push(`${relativePath} invalid ${field}: ${value}`);
      }
    }

    for (const section of schema.sections || []) {
      if (!new RegExp(`^##\\s+${section}\\s*$`, "m").test(text)) {
        issues.push(`${relativePath} missing section: ${section}`);
      }
    }
  }
}

if (!exists("people/我.md")) {
  issues.push("missing owner node: people/我.md");
}

const notes = collectNotes();
for (const dir of [".", "raw", "people"]) {
  const files = dir === "." ? requiredRootFiles.filter((file) => exists(file)) : listMd(dir).map((file) => path.join(dir, file));
  for (const file of files) {
    for (const target of parseWikiLinks(read(file))) {
      if (!notes.has(target)) issues.push(`${file} has broken wikilink: [[${target}]]`);
    }
  }
}

const indexText = exists("index.md") ? read("index.md") : "";
for (const file of listMd("people")) {
  const stem = path.basename(file, ".md");
  if (!indexText.includes(`[[${stem}]]`)) {
    issues.push(`index.md missing link to people/${file}`);
  }
}

for (const file of listMd("people")) {
  const relativePath = path.join("people", file);
  const ownStem = path.basename(file, ".md");
  const text = read(relativePath);
  const relationship = parseScalar(parseFrontmatter(text), "relationship");
  const links = parseWikiLinks(text).filter((target) => target !== ownStem && notes.has(target));

  if (relationship !== "self" && !links.includes("我")) {
    issues.push(`${relativePath} must link back to [[我]]`);
  }

  if (relationship !== "self" && links.length < 2) {
    issues.push(`${relativePath} must include at least one valid internal relationship link besides [[我]]`);
  }
}

if (issues.length) {
  console.error("relationship_os lint failed:");
  for (const issue of issues) console.error(`- ${issue}`);
  process.exit(1);
}

console.log("relationship_os lint passed");
