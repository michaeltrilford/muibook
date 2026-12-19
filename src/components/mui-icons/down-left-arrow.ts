import { MuiIcon } from "./shared/icon";

class MuiIconDownLeftArrow extends MuiIcon {
  constructor() {
    super(
      "M12.268 18.031V13.3c0-1.322-.909-2.327-2.136-2.327-1.243 0-2.23 1.036-2.23 2.343l-.016 12.428c0 1.402.956 2.358 2.39 2.358h12.427c1.339 0 2.342-.989 2.342-2.232 0-1.195-1.02-2.134-2.342-2.134h-4.715l-2.789.144 1.992-1.816 10.133-10.15c1.162-1.195.925-2.501.048-3.346-.909-.877-2.183-.94-3.266.112l-10.15 10.15-1.832 1.99z",
    );
  }
}

if (!customElements.get("mui-icon-down-left-arrow")) {
  customElements.define("mui-icon-down-left-arrow", MuiIconDownLeftArrow);
}
