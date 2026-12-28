import { MuiIcon } from "./shared/icon";

class MuiIconFullscreen extends MuiIcon {
  constructor() {
    super("M6.429 21.253c1.065 0 1.928.863 1.928 1.928v3.214h5.786a1.929 1.929 0 0 1 0 3.858H7.714A3.214 3.214 0 0 1 4.5 27.038v-3.857c0-1.065.863-1.928 1.929-1.928m23.142 0c1.066 0 1.929.863 1.929 1.928v3.857a3.214 3.214 0 0 1-3.214 3.215h-6.429a1.929 1.929 0 0 1 0-3.858h5.786v-3.214c0-1.065.863-1.928 1.928-1.928M14.143 5.824a1.929 1.929 0 0 1 0 3.857H8.357v3.214a1.929 1.929 0 1 1-3.857 0V9.038a3.214 3.214 0 0 1 3.214-3.214zm14.143 0A3.214 3.214 0 0 1 31.5 9.038v3.857a1.929 1.929 0 1 1-3.857 0V9.681h-5.786a1.929 1.929 0 0 1 0-3.857z");
  }
}

if (!customElements.get("mui-icon-fullscreen")) {
  customElements.define("mui-icon-fullscreen", MuiIconFullscreen);
}
