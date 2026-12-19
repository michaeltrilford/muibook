import { MuiIcon } from "./shared/icon";

class MuiIconRightArrow extends MuiIcon {
  constructor() {
    super(
      "M7.627 20.354h13.21l2.598-.131-1.896 1.781-2.779 2.747c-.442.442-.785.965-.785 1.7 0 1.258.932 2.224 2.338 2.224.555 0 1.144-.262 1.618-.737l8.223-8.205c.424-.409.703-1.096.703-1.734s-.279-1.307-.703-1.732L21.931 8.06c-.474-.49-1.063-.735-1.618-.735-1.406 0-2.338.964-2.338 2.224 0 .718.328 1.258.785 1.683l2.78 2.78 1.895 1.765-2.599-.131H7.627c-1.503 0-2.484.932-2.484 2.353 0 1.423.98 2.355 2.484 2.355",
    );
  }
}

if (!customElements.get("mui-icon-right-arrow")) {
  customElements.define("mui-icon-right-arrow", MuiIconRightArrow);
}
