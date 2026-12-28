import { MuiIcon } from "./shared/icon";

class MuiIconExclamationmark extends MuiIcon {
  constructor() {
    super("M18.013 21.943c-1.554 0-2.357-.917-2.408-2.496l-.28-10.8c-.012-.23-.025-.497-.025-.688 0-1.694 1.031-2.688 2.713-2.688 1.68 0 2.7.994 2.7 2.688 0 .19-.013.458-.026.688l-.267 10.8c-.051 1.58-.866 2.496-2.407 2.496M18 29.7c-1.643 0-2.98-1.26-2.98-2.84s1.337-2.828 2.98-2.828 2.98 1.248 2.98 2.828S19.643 29.7 18 29.7");
  }
}

if (!customElements.get("mui-icon-exclamationmark")) {
  customElements.define("mui-icon-exclamationmark", MuiIconExclamationmark);
}
