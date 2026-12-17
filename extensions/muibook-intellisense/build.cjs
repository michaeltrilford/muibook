const fs = require("node:fs");
require("esbuild").buildSync({
  entryPoints: ["extension.cjs"],
  outfile: "dist/extension.cjs",
  bundle: true,
  platform: "node",
  target: "node18",
  external: ["vscode"],
  loader: { ".css": "text" },
  minify: true,
});
fs.copyFileSync("../../LICENSE", "dist/LICENSE.txt");
fs.copyFileSync("node_modules/culori/LICENSE", "dist/culori-LICENSE.txt");
