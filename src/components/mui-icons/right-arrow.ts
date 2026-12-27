import { MuiIcon } from "./shared/icon";

class MuiIconRightArrow extends MuiIcon {
  constructor() {
    super(
      "M5.9772 20.354h16.51l2.598-.131-1.896 1.781-4.129 4.097c-.442.442-.785.965-.785 1.7 0 1.258.932 2.224 2.338 2.224.555 0 1.144-.262 1.618-.737l9.573-9.555c.424-.409.703-1.096.703-1.734s-.279-1.307-.703-1.732l-9.573-9.557c-.474-.49-1.063-.735-1.618-.735-1.406 0-2.338.964-2.338 2.224 0 .718.328 1.258.785 1.683l4.13 4.13 1.895 1.765-2.599-.131H5.9772c-1.503 0-2.484.932-2.484 2.353 0 1.423.98 2.355 2.484 2.355",
    );
  }
}

if (!customElements.get("mui-icon-right-arrow")) {
  customElements.define("mui-icon-right-arrow", MuiIconRightArrow);
}
