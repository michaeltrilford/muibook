import { MuiIcon } from "./shared/icon";

class MuiIconSpinner extends MuiIcon {
  constructor() {
    super({
      svg: `<path fill-rule="evenodd" opacity="0.24" d="M18 4a14 14 0 1 0 0 28a14 14 0 1 0 0-28m0 4a10 10 0 1 1 0 20a10 10 0 1 1 0-20"></path><path d="M18 4a14 14 0 0 1 14 14h-4a10 10 0 0 0-10-10z"></path>`,
    });
  }
}

if (!customElements.get("mui-icon-spinner")) {
  customElements.define("mui-icon-spinner", MuiIconSpinner);
}
