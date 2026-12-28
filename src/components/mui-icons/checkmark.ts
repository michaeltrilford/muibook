import { MuiIcon } from "./shared/icon";

class MuiIconCheckmark extends MuiIcon {
  constructor() {
    super("M15.437 29.614c-.946 0-1.687-.32-2.314-1.049l-6.583-7.76c-.563-.638-.754-1.188-.754-1.853 0-1.47 1.1-2.556 2.607-2.556.857 0 1.483.294 2.02.933l4.973 5.944L25.293 7.73c.626-.972 1.278-1.342 2.288-1.342 1.496 0 2.633 1.086 2.633 2.53 0 .537-.166 1.113-.562 1.7L17.84 28.413c-.55.818-1.355 1.201-2.403 1.201");
  }
}

if (!customElements.get("mui-icon-checkmark")) {
  customElements.define("mui-icon-checkmark", MuiIconCheckmark);
}
