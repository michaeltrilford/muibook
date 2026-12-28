import { MuiIcon } from "./shared/icon";

class MuiIconRectangleRightDrawer extends MuiIcon {
  constructor() {
    super("M8.145 30.177a5.143 5.143 0 0 1-5.143-5.143V10.966a5.143 5.143 0 0 1 5.143-5.143h19.71a5.143 5.143 0 0 1 5.143 5.143v14.068a5.143 5.143 0 0 1-5.143 5.143zM20.947 9.68H8.145c-.71 0-1.285.576-1.286 1.285v14.067c0 .71.576 1.285 1.286 1.285h12.802zm6.908 16.637c.71 0 1.286-.576 1.286-1.286V10.966c0-.71-.576-1.285-1.286-1.285h-4.337v16.637z");
  }
}

if (!customElements.get("mui-icon-rectangle-right-drawer")) {
  customElements.define("mui-icon-rectangle-right-drawer", MuiIconRectangleRightDrawer);
}
