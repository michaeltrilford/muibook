import { MuiIcon } from "./shared/icon";

class MuiIconDrag extends MuiIcon {
  constructor() {
    super("M14.143 24.429a1.929 1.929 0 1 1 0 3.857 1.929 1.929 0 0 1 0-3.857m7.714 0a1.93 1.93 0 1 1 0 3.858 1.93 1.93 0 0 1 0-3.858m-7.714-8.358a1.929 1.929 0 1 1 0 3.858 1.929 1.929 0 0 1 0-3.858m7.714 0a1.929 1.929 0 1 1 0 3.858 1.929 1.929 0 0 1 0-3.858m-7.714-8.357a1.929 1.929 0 1 1-.001 3.858 1.929 1.929 0 0 1 0-3.858m7.714 0a1.928 1.928 0 1 1 0 3.858 1.928 1.928 0 0 1 0-3.857");
  }
}

if (!customElements.get("mui-icon-drag")) {
  customElements.define("mui-icon-drag", MuiIconDrag);
}
