import { MuiIcon } from "./shared/icon";

class MuiIconUpRightArrow extends MuiIcon {
  constructor() {
    super(
      "M8.622 27.428c.908.876 2.198.94 3.28-.111l10.145-10.145 1.815-1.99-.144 2.787v4.73c0 1.32.924 2.325 2.15 2.325 1.227 0 2.23-1.035 2.23-2.341l.016-12.422c0-1.401-.955-2.356-2.389-2.356H13.29c-1.322 0-2.342.987-2.342 2.213 0 1.211 1.036 2.15 2.357 2.15h4.714l2.787-.144-1.991 1.816L8.67 24.084c-1.162 1.194-.908 2.5-.048 3.344",
    );
  }
}

if (!customElements.get("mui-icon-up-right-arrow")) {
  customElements.define("mui-icon-up-right-arrow", MuiIconUpRightArrow);
}
