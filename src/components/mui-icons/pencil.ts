import { MuiIcon } from "./shared/icon";

class MuiIconPencil extends MuiIcon {
  constructor() {
    super(
      "m28.137 11.243 1.71-1.692c.837-.837.871-1.797.087-2.582l-.698-.716c-.785-.784-1.763-.714-2.582.106L24.927 8.05zM10.465 28.898l16.102-16.12-3.176-3.192-16.12 16.12L5.894 29.3c-.226.593.366 1.151.908.96z",
    );
  }
}

if (!customElements.get("mui-icon-pencil")) {
  customElements.define("mui-icon-pencil", MuiIconPencil);
}
