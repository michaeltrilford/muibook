import { build } from "esbuild";
import { fileURLToPath } from "node:url";

await build({
  entryPoints: [fileURLToPath(new URL("../src/theme/tools.js", import.meta.url))],
  outfile: fileURLToPath(new URL("../../muibook-knowledge/theme-tools.cjs", import.meta.url)),
  bundle: true, platform: "node", format: "cjs", minify: true, legalComments: "inline",
});
