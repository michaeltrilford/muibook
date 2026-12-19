import { MuiIcon } from "./shared/icon";

class MuiIconSquare extends MuiIcon {
  constructor() {
    super(
      "M8.376 33.257q-2.729 0-4.181-1.452-1.452-1.436-1.452-4.15V8.345q0-2.714 1.452-4.15 1.452-1.452 4.181-1.452h19.247q2.73 0 4.182 1.452 1.452 1.436 1.452 4.15v19.31q0 2.714-1.452 4.15-1.452 1.452-4.182 1.452zm.447-4.117h18.353q.958 0 1.453-.48.51-.477.51-1.5V8.856q0-1.02-.51-1.5-.495-.495-1.453-.495H8.823q-.957 0-1.468.495-.495.48-.495 1.5v18.306q0 1.02.495 1.5.51.479 1.468.479",
    );
  }
}

if (!customElements.get("mui-icon-square")) {
  customElements.define("mui-icon-square", MuiIconSquare);
}
