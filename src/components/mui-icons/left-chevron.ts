import { MuiIcon } from "./shared/icon";

class MuiIconLeftChevron extends MuiIcon {
  constructor() {
    super("M9.386 18c.013-.826.288-1.482.983-2.15l9.664-9.467a2.37 2.37 0 0 1 1.757-.721c1.429 0 2.596 1.167 2.596 2.557 0 .694-.289 1.363-.852 1.9l-8.17 7.868 8.17 7.893c.55.538.852 1.194.852 1.902 0 1.402-1.167 2.556-2.596 2.556-.682 0-1.272-.223-1.757-.72l-9.664-9.468c-.695-.668-.983-1.337-.983-2.15");
  }
}

if (!customElements.get("mui-icon-left-chevron")) {
  customElements.define("mui-icon-left-chevron", MuiIconLeftChevron);
}
