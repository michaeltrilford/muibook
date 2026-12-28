import { MuiIcon } from "./shared/icon";

class MuiIconAdd extends MuiIcon {
  constructor() {
    super("M6 18.007a2.536 2.536 0 0 1 2.522-2.536h6.95V8.536A2.54 2.54 0 0 1 18.006 6a2.536 2.536 0 0 1 2.522 2.536v6.935h6.949A2.536 2.536 0 0 1 30 18.007a2.524 2.524 0 0 1-2.522 2.522h-6.95v6.949A2.524 2.524 0 0 1 18.008 30a2.527 2.527 0 0 1-2.536-2.522v-6.95H8.522A2.524 2.524 0 0 1 6 18.008");
  }
}

if (!customElements.get("mui-icon-add")) {
  customElements.define("mui-icon-add", MuiIconAdd);
}
