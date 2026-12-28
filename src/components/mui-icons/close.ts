import { MuiIcon } from "./shared/icon";

class MuiIconClose extends MuiIcon {
  constructor() {
    super("M8.435 27.563c-.933-.933-.894-2.55-.026-3.405l6.169-6.168-6.169-6.155c-.868-.854-.894-2.458.026-3.391.934-.934 2.55-.894 3.406-.04l6.168 6.155 6.142-6.142c.907-.907 2.459-.894 3.392.04.934.92.947 2.484.04 3.391L21.44 17.99l6.143 6.155c.907.907.894 2.471-.04 3.405-.92.933-2.485.933-3.392.026l-6.142-6.155-6.168 6.168c-.855.855-2.472.894-3.406-.026");
  }
}

if (!customElements.get("mui-icon-close")) {
  customElements.define("mui-icon-close", MuiIconClose);
}
