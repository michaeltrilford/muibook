import { MuiIcon } from "./shared/icon";

class MuiIconStickyNote extends MuiIcon {
  constructor() {
    super(
      "M10 5h16q5 0 5 5v7.25c0 3.25-1.75 6-4.75 9S20.5 31 17.25 31H10q-5 0-5-5V10q0-5 5-5m.25 3.25q-2 0-2 2v15.5q0 2 2 2H16q2 0 2-2V23q0-5 5-5h2.75q2 0 2-2v-5.75q0-2-2-2zm16.4 12.6q-.65.15-1.4.15H23q-2 0-2 2v2.25q0 .75-.15 1.4c1.9-1.05 4.75-3.9 5.8-5.8",
    );
  }
}

if (!customElements.get("mui-icon-sticky-note")) {
  customElements.define("mui-icon-sticky-note", MuiIconStickyNote);
}
