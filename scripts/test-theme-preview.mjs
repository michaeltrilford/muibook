import assert from "node:assert/strict";

// Reload the site module with a fresh document and the same browser storage.
const storage = new Map([["brand", "ana"]]);
Object.defineProperty(globalThis, "localStorage", { value: {
  getItem: key => storage.get(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: key => storage.delete(key),
} });
const tools = new Map();
const styles = new Map();
async function loadPage(id) {
  styles.clear();
  tools.clear();
  globalThis.window = new EventTarget();
  globalThis.document = {
    documentElement: { dataset: { theme: "dark" } },
    getElementById: id => styles.get(id),
    createElement: () => ({ remove() { styles.delete(this.id); } }),
    head: { append: el => styles.set(el.id, el) },
    modelContext: { registerTool: tool => tools.set(tool.name, tool) },
  };
  return import("../src/muibook/local-components/theme/brand.js?" + id);
}

const page = await loadPage("first");
const first = { brand: "Orchid", colour: "#635BFF" };
const second = { brand: "Ocean", colour: "#008878" };
const draft = await tools.get("generate_theme").execute(first);
assert.equal(draft.isError, false);
assert.equal(page.currentBrand(), "ana");
assert.equal(styles.size, 0);

page.applyBrand(first);
assert.equal(document.documentElement.dataset.brand, "custom");
const style = styles.get("muibook-custom-css");
assert.match(style.textContent, /#635BFF/);
const preview = await tools.get("apply_theme").execute(second);
assert.equal(preview.isError, false);
assert.match(style.textContent, /#008878/);
assert.equal(document.documentElement.dataset.theme, "dark");

const reloaded = await loadPage("reload");
assert.equal(reloaded.currentBrand(), "custom");
assert.deepEqual(reloaded.savedBrand, second);
assert.equal(styles.get("muibook-custom-css").textContent, style.textContent);
reloaded.endBrandPreview();
assert.deepEqual(document.documentElement.dataset, { brand: "ana", theme: "dark" });
assert.equal(styles.size, 0);
assert.equal(storage.has("muibook.custom.brand"), false);
assert.equal((await loadPage("after")).currentBrand(), "ana");

storage.set("brand", "custom");
storage.set("muibook.custom.brand", JSON.stringify(first));
const legacy = await loadPage("legacy");
assert.deepEqual(legacy.savedBrand, first);
legacy.endBrandPreview();
assert.equal(legacy.currentBrand(), "mui");
console.log("Theme preview, WebMCP, reload and restore checks passed.");
