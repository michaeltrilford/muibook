# Muibook IntelliSense

Experimental CSS, SCSS and Less authoring tools for Muibook. The extension runs locally on the open document. It does not change the project build.

1. Install the VSIX using **Extensions: Install from VSIX** in the VS Code Command Palette.
2. In a CSS file, run **Muibook: Insert --colour() definition** at the top level once, after imports. Use a browser that supports CSS custom functions.
3. Define a base and type `--c` in a property value. Choose **--colour**. Use Ctrl+Space inside a call for tokens, preferred strengths or opacity percentages.

```css
:root {
  --blue: #2567b7;
  --feedback-info-background: --colour(var(--blue), 60);
  --feedback-info-text: --colour(var(--blue), 725);
  --feedback-info-icon: --colour(var(--blue), 645);
  --overlay: --colour(var(--blue), 137, 7%);
}
```

Hover for the resolved colour and fallback. To support a browser without custom functions, place the cursor in a call and run **Muibook: Copy CSS colour fallback**. Paste the resulting expression in place of the call. This requires CSS color-mix(). Check preprocessing support separately if using SCSS or Less.

## Scope

Strength runs from 0 (white) to 500 (base) to 1000 (black). Suggestions are optional. Exact brand ramps still work. Traditional swatches and generated shades can differ at the same step.

Swatches estimate sRGB using directly declared colours and simple aliases in the current rule or :root. White and black are defaults. Imports, the full cascade, runtime styles, calculated arguments and theme switches are outside the preview. Contrast checks cover opaque --feedback-*-text and --feedback-*-icon against matching opaque backgrounds. They assume normal text and essential icons. Confirm contrast in the rendered interface.

## Build

Run npm ci and npm run package here with Node 20.19 or newer. The VSIX is written to public/downloads in the Muibook checkout.
