import { MuiIcon } from "./shared/icon";

class MuiIconVerticalEllipsis extends MuiIcon {
  constructor() {
    super("M14.943 8.875a3.053 3.053 0 0 1 3.05-3.051 3.064 3.064 0 0 1 3.064 3.05 3.067 3.067 0 0 1-3.063 3.064 3.056 3.056 0 0 1-3.05-3.063m0 8.52c0-1.689 1.362-3.05 3.05-3.05a3.056 3.056 0 0 1 3.064 3.05 3.067 3.067 0 0 1-3.063 3.064 3.056 3.056 0 0 1-3.05-3.064m0 8.521a3.056 3.056 0 0 1 3.05-3.063 3.067 3.067 0 0 1 3.064 3.063 3.064 3.064 0 0 1-3.063 3.05 3.053 3.053 0 0 1-3.05-3.05");
  }
}

if (!customElements.get("mui-icon-vertical-ellipsis")) {
  customElements.define("mui-icon-vertical-ellipsis", MuiIconVerticalEllipsis);
}
