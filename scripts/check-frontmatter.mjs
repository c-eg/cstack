import { readdirSync, readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { parse } from "yaml";

const skills = readdirSync("skills", { recursive: true }).filter(
  (path) => basename(path) === "SKILL.md",
);
if (!skills.length) throw new Error("No SKILL.md files found");

for (const path of skills) {
  const file = join("skills", path);
  try {
    const lines = readFileSync(file, "utf8").split(/\r?\n/);
    const end = lines.indexOf("---", 1);
    if (lines[0] !== "---" || end < 1) {
      throw new Error("Expected YAML frontmatter between two --- lines");
    }

    const meta = parse(lines.slice(1, end).join("\n"));
    const name = basename(dirname(file));
    if (meta?.name !== name) throw new Error(`Expected name to match folder "${name}"`);
    if (typeof meta.description !== "string" || !meta.description.trim()) {
      throw new Error("Expected a non-empty description");
    }
  } catch (error) {
    console.error(`${file}: ${error.message}`);
    process.exitCode = 1;
  }
}

if (!process.exitCode) console.log(`Checked ${skills.length} SKILL.md file(s).`);
