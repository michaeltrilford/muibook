import { MuiIcon } from "./shared/icon";

class MuiIconForwardFill extends MuiIcon {
  constructor() {
    super(
      "M2.743 24.663V11.337q0-.934.508-1.413a1.68 1.68 0 0 1 1.19-.478q.609 0 1.188.346l11.08 6.444q.64.377.986.783t.346.986q0 .57-.346.976t-.986.783l-11.08 6.454a2.35 2.35 0 0 1-1.189.336q-.68 0-1.19-.478-.507-.478-.507-1.413m15.216 0V11.337q0-.934.498-1.413a1.7 1.7 0 0 1 1.2-.478q.61 0 1.189.346l11.08 6.444q.64.377.985.783.346.407.346.986 0 .57-.346.976-.345.406-.986.783l-11.08 6.454a2.35 2.35 0 0 1-1.188.336q-.691 0-1.2-.478-.498-.478-.498-1.413",
    );
  }
}

if (!customElements.get("mui-icon-forward-fill")) {
  customElements.define("mui-icon-forward-fill", MuiIconForwardFill);
}
