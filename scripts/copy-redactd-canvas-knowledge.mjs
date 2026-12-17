import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const sourceDir = path.resolve(__dirname, "..");
// The site build can run without either local Canvas checkout.
const pluginDirs = ["RedactdCanvas", "RedactdCanvasAnti"]
  .map((repo) => path.resolve(sourceDir, "..", repo, "plugins"))
  .filter((dir) => fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory());

if (!pluginDirs.length) {
  console.log("Skipping Redactd Canvas sync. No sibling plugins directories found.");
}

const filesToCopy = [
  { src: "public/custom-elements.json", dest: "custom-elements.json" },
  { src: "public/dynamic-attrs.json", dest: "dynamic-attrs.json" },
  { src: "DESIGN.md", dest: "DESIGN.md" },
  { src: "extensions/muibook-intellisense/preferences.json", dest: "dynamic-colours.json" },
  { src: "src/knowledge/json-rules.ts", dest: "json-rules.ts" },
  { src: "src/knowledge/compositions.ts", dest: "compositions.ts" },
  { src: "skills/muibook-components/SKILL.md", dest: "skills/muibook-components/SKILL.md" },
  { src: "skills/redactd-canvas-muibook/SKILL.md", dest: "skills/redactd-canvas-muibook/SKILL.md" },
  { src: "skills/muibook-json-rules/SKILL.md", dest: "skills/muibook-json-rules/SKILL.md" },
  { src: "skills/wireframe-to-muibook-components/SKILL.md", dest: "skills/wireframe-to-muibook-components/SKILL.md" },
];

for (const pluginDir of pluginDirs) {
  const destDir = path.join(pluginDir, "assets/muibook-knowledge");
  console.log(`Copying Redactd Canvas knowledge files to: ${destDir}`);
  fs.mkdirSync(destDir, { recursive: true });

  const legacyFiles = ["rules.ts", "keywords.ts"];
  for (const file of legacyFiles) {
    fs.rmSync(path.join(destDir, file), { force: true });
  }

  for (const { src, dest } of filesToCopy) {
    const srcPath = path.join(sourceDir, src);
    const destPath = path.join(destDir, dest);

    if (!fs.existsSync(srcPath)) {
      throw new Error(`Missing knowledge source: ${src}`);
    }

    fs.mkdirSync(path.dirname(destPath), { recursive: true });
    fs.copyFileSync(srcPath, destPath);
    console.log(`Copied: ${src} -> ${dest}`);
  }

  const skillDir = path.join(pluginDir, "skills/redactd-canvas-muibook");
  console.log(`Copying redactd-canvas-muibook SKILL.md to: ${skillDir}`);
  fs.mkdirSync(skillDir, { recursive: true });
  const srcPath = path.join(sourceDir, "skills/redactd-canvas-muibook/SKILL.md");
  const destPath = path.join(skillDir, "SKILL.md");
  fs.copyFileSync(srcPath, destPath);
  console.log(`Copied: skills/redactd-canvas-muibook/SKILL.md -> ${destPath}`);
}

if (pluginDirs.length) console.log("Redactd Canvas knowledge sync complete.");
