import { MuiIcon } from "./shared/icon";

class MuiIconStopFill extends MuiIcon {
  constructor() {
    super("M7.773 25.458V10.542q0-1.319.741-2.047.753-.728 2.072-.728h14.828q1.33 0 2.072.728.74.729.74 2.047v14.916q0 1.306-.74 2.034-.74.741-2.072.741H10.586q-1.32 0-2.072-.74-.74-.729-.74-2.035");
  }
}

if (!customElements.get("mui-icon-stop-fill")) {
  customElements.define("mui-icon-stop-fill", MuiIconStopFill);
}
