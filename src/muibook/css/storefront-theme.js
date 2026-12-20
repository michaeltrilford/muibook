import jal from "./themes/jal/index.css?raw";
import ana from "./themes/ana/index.css?raw";
import sensei from "./themes/sensei/index.css?raw";
import paperclip from "./themes/paperclip/index.css?raw";
import app from "./app-theme.css?raw";
import { fallbackCSS, supportsColour } from "./storefront-colours.js";

// Use the function supplied by the active token stylesheet for brand overrides.
const css = [jal, ana, sensei, paperclip, app].join("\n");
const style = document.createElement("style");
document.head.append(style);
style.textContent = supportsColour() ? css : fallbackCSS(css);

if (import.meta.hot) import.meta.hot.dispose(() => style.remove());
