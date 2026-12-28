import { MuiIcon } from "./shared/icon";

class MuiIconMenu extends MuiIcon {
  constructor() {
    super("M6.114 21C4.53 21 3 19.63 3 18s1.531-3 3.114-3h23.773C31.537 15 33 16.37 33 18s-1.462 3-3.113 3zM6.114 12C4.53 12 3 10.63 3 9s1.531-3 3.114-3h23.773C31.537 6 33 7.37 33 9s-1.462 3-3.113 3zM6.114 30C4.53 30 3 28.63 3 27s1.531-3 3.114-3h23.773C31.537 24 33 25.37 33 27s-1.462 3-3.113 3z");
  }
}

if (!customElements.get("mui-icon-menu")) {
  customElements.define("mui-icon-menu", MuiIconMenu);
}
