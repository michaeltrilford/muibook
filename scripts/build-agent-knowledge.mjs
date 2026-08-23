import fs from "node:fs";

const rulesPath = "src/knowledge/json-rules.ts";
const slicesPath = "src/knowledge/json-rule-slices.ts";
const compositionsPath = "src/knowledge/compositions.ts";

const agentPromptsPath = "src/agent/prompts/index.ts";
const legacyAgentKeywordsDir = "src/agent/keywords";

const writeFile = (path, content) => {
  fs.writeFileSync(path, `${content.trimEnd()}\n`);
};

fs.rmSync(legacyAgentKeywordsDir, { recursive: true, force: true });

for (const path of [rulesPath, slicesPath, compositionsPath]) {
  if (!fs.existsSync(path)) {
    throw new Error(`Missing knowledge source: ${path}`);
  }
}

writeFile(
  agentPromptsPath,
  `import { agentCompositions } from "../../knowledge/compositions";
import {
  muiscanAddendum,
  promptCore,
  promptPacks,
} from "../../knowledge/json-rule-slices";
import { rules } from "../../knowledge/json-rules";

export type PromptPackId = keyof typeof promptPacks;

export const promptPackMatchers: Record<PromptPackId, RegExp> = {
  forms:
    /\\b(form|login|sign ?up|sign ?in|register|email|password|checkbox|radio button|switch|textarea|datepicker|timepicker|file upload|chip input|range input|color input|form field)\\b/i,
  accordion: /\\b(accordion|disclosure|expandable section)\\b/i,
  navigation:
    /\\b(tab ?bar|tab(?:s| item| panel| controller)|stepper|carousel)\\b/i,
  feedback:
    /\\b(alert|toast|snackbar|spinner|loader|progress bar|page message)\\b/i,
  tables: /\\b(table|data grid|spreadsheet)\\b/i,
  assets:
    /\\b(smart ?card|payment card|credit card|visa|mastercard|amex|avatar|partner|logo|background image|hero image|product image)\\b/i,
  prompt:
    /\\b(ai prompt|chat (?:ui|message|input)|work ?log|preview chip|action toggle|context bar|result bar|file ?diff|agent chat|prompt composer)\\b/i,
  charts:
    /\\b(chart|sparkline|candlestick|time ?series|ticker|financial (?:chart|bar)|comparison chart|market (?:chart|sparkline))\\b/i,
  slides: /\\b(slide ?frame|slide ?deck|slideshow|presentation|powerpoint)\\b/i,
  media:
    /\\b(video(?: thumbnail)?|youtube|soundcloud|audio player|media player|3d model|model viewer|\\.glb|\\.usdz)\\b/i,
};

export { muiscanAddendum, promptCore, promptPacks };

export const resolvePromptPacks = (text: string): string =>
  (Object.keys(promptPacks) as PromptPackId[])
    .filter((id) => promptPackMatchers[id].test(text))
    .map((id) => promptPacks[id])
    .join("");

export const assemblePrompt = (text = ""): string =>
  \`\${promptCore}\${resolvePromptPacks(text)}\`;

export const prompts = [
  {
    role: "system",
    content: rules,
  },
  {
    role: "assistant",
    name: "examples",
    content: JSON.stringify(agentCompositions),
  },
];
`,
);
