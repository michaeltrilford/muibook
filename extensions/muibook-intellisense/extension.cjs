const v = require("vscode");
const { formatHex8, formatHex } = require("culori");
const { analyse, suggestions, fallback } = require("./colours.cjs");
const definition = require("../../src/muibook/story/tokens/colour-preview.css");
const languages = ["css", "scss", "less"];
const signature = "--colour(base, strength = 500, opacity = 100%)";
const help =
  "0 is theme white, 500 is the base and 1000 is theme black. Any intermediate strength is valid. Requires the Muibook CSS function.";

function activate(context) {
  const diagnostics = v.languages.createDiagnosticCollection("Muibook");
  const models = new WeakMap();
  function model(doc) {
    if (models.get(doc)?.version !== doc.version) {
      const text = doc.getText();
      models.set(doc, {
        version: doc.version,
        ...(text.includes("--c") ? analyse(text) : analyse("")),
      });
    }
    return models.get(doc);
  }
  const range = (doc, c) =>
    new v.Range(doc.positionAt(c.start), doc.positionAt(c.end));
  const current = (doc, pos) => {
    const offset = doc.offsetAt(pos);
    return model(doc).calls.find((c) => c.start <= offset && offset <= c.end);
  };
  function check(doc) {
    if (!languages.includes(doc.languageId)) return;
    const items = [];
    for (const c of model(doc).calls) {
      const message =
        c.error ||
        (c.ratio < c.target &&
          `Estimated contrast ${c.ratio.toFixed(2)}:1 against ${c.background} is below ${c.target}:1.`);
      if (message)
        items.push(
          new v.Diagnostic(
            range(doc, c),
            message,
            v.DiagnosticSeverity.Warning,
          ),
        );
    }
    diagnostics.set(doc.uri, items);
  }

  const provider = {
    provideCompletionItems(doc, pos) {
      const offset = doc.offsetAt(pos);
      const before = model(doc).text.slice(Math.max(0, offset - 500), offset);
      const word = /[\w%-]*$/.exec(before)[0];
      const replace = new v.Range(pos.translate(0, -word.length), pos);
      if (/(?:^|[;{\s])[-\w]+\s*:\s*--c[\w-]*$/.test(before)) {
        const item = new v.CompletionItem(
          "--colour",
          v.CompletionItemKind.Function,
        );
        item.range = replace;
        item.detail = signature;
        item.documentation = help;
        item.insertText = new v.SnippetString(
          "--colour(var(${1:--blue}), ${2:500}$0)",
        );
        return [item];
      }
      return suggestions(model(doc), offset).map(
        ({ value, detail, hex }, i) => {
          const item = new v.CompletionItem(
            value,
            hex ? v.CompletionItemKind.Color : v.CompletionItemKind.Value,
          );
          item.range = replace;
          item.detail = "Muibook · " + detail;
          item.documentation = hex || help;
          item.sortText = "00" + String(i).padStart(3, "0");
          return item;
        },
      );
    },
    provideHover(doc, pos) {
      const c = current(doc, pos);
      if (!c) return;
      const md = new v.MarkdownString();
      md.appendCodeblock(signature, "css").appendText(help);
      if (c.error) md.appendText("\n\n" + c.error);
      else {
        md.appendText(
          "\n\n" +
            (c.colour
              ? "Estimated sRGB " +
                (c.colour.alpha === 1
                  ? formatHex(c.colour)
                  : formatHex8(c.colour))
              : "Unresolved colour. Define the base in this rule or :root for a preview."),
        );
        if (c.ratio)
          md.appendText(
            `\n\nContrast against ${c.background} · ${c.ratio.toFixed(2)}:1 (target ${c.target}:1)`,
          );
        md.appendCodeblock(fallback(c), "css");
      }
      return new v.Hover(md, range(doc, c));
    },
    provideDocumentColors(doc) {
      return model(doc)
        .calls.filter((c) => c.colour)
        .map((c) => {
          const { r, g, b, alpha } = c.colour;
          const clamp = (x) => Math.max(0, Math.min(1, x));
          return new v.ColorInformation(
            range(doc, c),
            new v.Color(clamp(r), clamp(g), clamp(b), alpha),
          );
        });
    },
    provideColorPresentations(colour, ctx) {
      const { red: r, green: g, blue: b, alpha } = colour;
      const call = current(ctx.document, ctx.range.start);
      if (!call) return [];
      const hex = formatHex8({ mode: "rgb", r, g, b, alpha });
      const original = new v.ColorPresentation(call.raw);
      const replacement = new v.ColorPresentation(hex);
      return call.colour && hex === formatHex8(call.colour)
        ? [original, replacement]
        : [replacement];
    },
  };
  context.subscriptions.push(
    diagnostics,
    v.languages.registerCompletionItemProvider(
      languages,
      provider,
      "(",
      ",",
      " ",
      "c",
    ),
    v.languages.registerHoverProvider(languages, provider),
    v.languages.registerColorProvider(languages, provider),
    v.workspace.onDidOpenTextDocument(check),
    v.workspace.onDidChangeTextDocument((e) => {
      if (e.contentChanges.length) check(e.document);
    }),
    v.workspace.onDidCloseTextDocument((doc) => diagnostics.delete(doc.uri)),
    v.commands.registerCommand("muibook.copyColourFallback", async () => {
      const e = v.window.activeTextEditor;
      const call = e && current(e.document, e.selection.active);
      if (!call || call.error)
        return v.window.showInformationMessage(
          "Place the cursor in a valid --colour() call with literal strength and opacity.",
        );
      await v.env.clipboard.writeText(fallback(call));
      v.window.setStatusBarMessage("Copied CSS colour fallback", 2500);
    }),
    v.commands.registerCommand("muibook.insertColourFunction", async () => {
      const e = v.window.activeTextEditor;
      if (!e || !languages.includes(e.document.languageId))
        return v.window.showInformationMessage("Open a stylesheet first.");
      if (/@function\s+--colour\s*\(/.test(model(e.document).text))
        return v.window.showInformationMessage(
          "--colour() is already defined here.",
        );
      await e.edit((edit) => edit.insert(e.selection.active, definition));
    }),
  );
  v.workspace.textDocuments.forEach(check);
}
module.exports = { activate };
