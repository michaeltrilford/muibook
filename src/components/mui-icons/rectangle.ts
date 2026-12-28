import { MuiIcon } from "./shared/icon";

class MuiIconRectangle extends MuiIcon {
  constructor() {
    super("M32.998 25.033a5.143 5.143 0 0 1-5.143 5.143H8.145a5.143 5.143 0 0 1-5.143-5.143V10.967a5.143 5.143 0 0 1 5.143-5.143h19.71a5.143 5.143 0 0 1 5.143 5.143zM8.145 9.681c-.71 0-1.286.576-1.286 1.286v14.066c0 .71.576 1.286 1.286 1.286h19.71c.71 0 1.285-.576 1.286-1.286V10.967c0-.71-.576-1.286-1.286-1.286z");
  }
}

if (!customElements.get("mui-icon-rectangle")) {
  customElements.define("mui-icon-rectangle", MuiIconRectangle);
}
