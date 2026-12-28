import { MuiIcon } from "./shared/icon";

class MuiIconSubtract extends MuiIcon {
  constructor() {
    super("M7.698 20.5C6.327 20.5 5 19.359 5 18s1.327-2.5 2.698-2.5h20.604C29.732 15.5 31 16.641 31 18s-1.267 2.5-2.698 2.5z");
  }
}

if (!customElements.get("mui-icon-subtract")) {
  customElements.define("mui-icon-subtract", MuiIconSubtract);
}
