import css from "./app-theme.css?raw";
import definition from "../story/tokens/colour-preview.css?raw";
import { fallbackCSS, supportsColour } from "./storefront-colours.js";

// Probe an actual computed colour. Browsers can accept an unknown function
// inside a custom property and only reject it when the property is used.
const style = document.createElement("style");
style.textContent = definition;
document.head.append(style);
style.textContent = supportsColour() ? definition + "\n" + css : fallbackCSS(css);

if (import.meta.hot) import.meta.hot.dispose(() => style.remove());
