import { MuiIcon } from "./shared/icon";

class MuiIconRectangleLeftDrawer extends MuiIcon {
  constructor() {
    super("M27.855 5.823a5.143 5.143 0 0 1 5.143 5.143v14.068a5.143 5.143 0 0 1-5.143 5.143H8.145a5.143 5.143 0 0 1-5.143-5.143V10.966a5.143 5.143 0 0 1 5.143-5.143zM15.053 26.32h12.802c.71 0 1.285-.577 1.286-1.286V10.968c0-.71-.576-1.286-1.286-1.286H15.053zM8.145 9.682c-.71 0-1.286.576-1.286 1.285v14.067c0 .71.576 1.285 1.286 1.286h4.337V9.682z");
  }
}

if (!customElements.get("mui-icon-rectangle-left-drawer")) {
  customElements.define("mui-icon-rectangle-left-drawer", MuiIconRectangleLeftDrawer);
}
