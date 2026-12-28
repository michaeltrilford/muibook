// Mui Design System • icons/cut • 36 × 36 SVG paths
import { defineFamily, type Pen } from "../shared/drawing";
import { outlines } from "../shared/outlines";

const flat: Pen = { width: 3, cap: "butt", join: "miter" };
const square: Pen = { width: [3, 3, 3, 3.263, 3.6], cap: "square", join: "bevel" };

defineFamily("cut", {
  ...outlines(square),
  "panel": [
    ["M4.13 6.9H31.88V29.1H4.13V6.9ZM12.68 16.73H23.32V23.77H12.68V16.73Z", flat],
  ],
}, {
  "panel": [
    ["M4.13 6.9L31.87 6.9L31.87 29.1L4.13 29.1L4.13 6.9ZM12.08 15.6L23.92 15.6L23.92 23.4L12.08 23.4L12.08 15.6Z", flat],
  ],
});
