import { MuiIcon } from "./shared/icon";

class MuiIconPause extends MuiIcon {
  constructor() {
    super("M12.01 28.384q-.828 0-1.255-.427-.414-.427-.414-1.256V9.286q0-.828.414-1.243.427-.426 1.256-.427h2.863q.816 0 1.243.402.426.402.427 1.268v17.415q0 .829-.427 1.256-.428.426-1.243.427zm9.129 0q-.828 0-1.256-.427-.426-.427-.427-1.256V9.286q0-.828.427-1.243.428-.426 1.256-.427h2.85q.83 0 1.243.402.427.402.427 1.268v17.415q0 .829-.427 1.256-.414.426-1.243.427z");
  }
}

if (!customElements.get("mui-icon-pause")) {
  customElements.define("mui-icon-pause", MuiIconPause);
}
