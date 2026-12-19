import { MuiIcon } from "./shared/icon";

class MuiIconBackwardFill extends MuiIcon {
  constructor() {
    super(
      "M33.257 24.663q0 .934-.508 1.413a1.66 1.66 0 0 1-1.19.478q-.61 0-1.189-.336l-11.08-6.454q-.64-.377-.985-.783a1.46 1.46 0 0 1-.346-.976q0-.58.346-.986.345-.407.986-.783l11.08-6.444q.579-.346 1.189-.346.69 0 1.189.478.508.479.508 1.413zm-15.216 0q0 .934-.509 1.413a1.66 1.66 0 0 1-1.189.478q-.61 0-1.19-.336L4.085 19.764q-.65-.377-.996-.783a1.46 1.46 0 0 1-.345-.976q0-.58.345-.986.346-.407.996-.783l11.07-6.444q.579-.346 1.189-.346.69 0 1.19.478.508.479.508 1.413z",
    );
  }
}

if (!customElements.get("mui-icon-backward-fill")) {
  customElements.define("mui-icon-backward-fill", MuiIconBackwardFill);
}
