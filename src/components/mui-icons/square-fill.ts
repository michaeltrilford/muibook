import { MuiIcon } from "./shared/icon";

class MuiIconSquareFill extends MuiIcon {
  constructor() {
    super(
      "M8.377 33.257q-2.73 0-4.182-1.452-1.452-1.436-1.452-4.15V8.345q0-2.714 1.452-4.15 1.453-1.452 4.182-1.452h19.247q2.73 0 4.181 1.452 1.452 1.436 1.452 4.15v19.31q0 2.714-1.452 4.15-1.452 1.452-4.181 1.452z",
    );
  }
}

if (!customElements.get("mui-icon-square-fill")) {
  customElements.define("mui-icon-square-fill", MuiIconSquareFill);
}
