import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sourceDir = path.resolve(__dirname, "..");
const destDir = path.resolve(sourceDir, "../muibook-knowledge");

await import("./build-knowledge-indexes.mjs");
await import("./bundle-theme.mjs");

const filesToCopy = [
  { src: "public/custom-elements.json", dest: "custom-elements.json" },
  { src: "public/dynamic-attrs.json", dest: "dynamic-attrs.json" },
  { src: "public/resource-index.json", dest: "resource-index.json" },
  { src: "public/skill-index.json", dest: "skill-index.json" },
  { src: "public/CHANGELOG.md", dest: "CHANGELOG.md" },
  { src: "AGENTS.md", dest: "AGENTS.md" },
  { src: "DESIGN.md", dest: "DESIGN.md" },
  { src: "extensions/muibook-intellisense/preferences.json", dest: "dynamic-colours.json" },
  { src: "src/knowledge/icons/sf-symbols-changes.md", dest: "icons/sf-symbols-changes.md" },
  { src: "src/knowledge/icons/sf-symbols-26A5353q.tsv", dest: "icons/sf-symbols-26A5353q.tsv" },
  { src: "src/knowledge/README.md", dest: "README.md" },
  { src: "src/knowledge/index.ts", dest: "index.ts" },
  { src: "src/knowledge/knowledge-map.md", dest: "knowledge-map.md" },
  { src: "src/knowledge/mcp-instructions.md", dest: "mcp-instructions.md" },
  { src: "src/knowledge/json-rules.ts", dest: "json-rules.ts" },
  { src: "src/knowledge/compositions.ts", dest: "compositions.ts" },
  { src: "src/knowledge/keywords.ts", dest: "keywords.ts" },
  { src: "skills/create-web-components/SKILL.md", dest: "skills/create-web-components/SKILL.md" },
  { src: "skills/create-ux-guidelines/SKILL.md", dest: "skills/create-ux-guidelines/SKILL.md" },
  { src: "skills/muibook-components/SKILL.md", dest: "skills/muibook-components/SKILL.md" },
  { src: "skills/muibook-icons/SKILL.md", dest: "skills/muibook-icons/SKILL.md" },
  { src: "skills/style-web-components/SKILL.md", dest: "skills/style-web-components/SKILL.md" },
  { src: "skills/redactd-canvas-muibook/SKILL.md", dest: "skills/redactd-canvas-muibook/SKILL.md" },
  { src: "skills/muibook-json-rules/SKILL.md", dest: "skills/muibook-json-rules/SKILL.md" },
  { src: "skills/wireframe-to-muibook-components/SKILL.md", dest: "skills/wireframe-to-muibook-components/SKILL.md" },
  { src: "src/types/react/typed-elements/index.d.ts", dest: "typed-elements.d.ts" },
];

const legacyFiles = [
  "create-web-components-skill.md",
  "create-ux-guidelines-skill.md",
  "compose-web-components-skill.md",
  "style-web-components-skill.md",
  "rules.ts"
];

console.log(`Copying knowledge files to: ${destDir}`);

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

for (const file of legacyFiles) {
  fs.rmSync(path.join(destDir, file), { force: true });
}

for (const { src, dest } of filesToCopy) {
  const srcPath = path.join(sourceDir, src);
  const destPath = path.join(destDir, dest);

  if (fs.existsSync(srcPath)) {
    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
    console.log(`✓ Copied: ${src} -> ${dest}`);
  } else {
    console.warn(`⚠ Warning: Source file does not exist: ${src}`);
  }
}

console.log("Knowledge sync complete!");
