import { MuiIcon } from "./shared/icon";

class MuiIconCircleFill extends MuiIcon {
  constructor() {
    super(
      "M17.993 33.25q-3.15 0-5.921-1.199a15.4 15.4 0 0 1-4.853-3.278 15.6 15.6 0 0 1-3.292-4.852Q2.743 21.148 2.743 18q0-3.162 1.184-5.92 1.198-2.774 3.292-4.868a15.4 15.4 0 0 1 4.853-3.278q2.773-1.184 5.92-1.184 3.164 0 5.921 1.184a15.33 15.33 0 0 1 8.145 8.145q1.2 2.759 1.199 5.921 0 3.148-1.199 5.92a15.37 15.37 0 0 1-8.145 8.131q-2.758 1.2-5.92 1.199",
    );
  }
}

if (!customElements.get("mui-icon-circle-fill")) {
  customElements.define("mui-icon-circle-fill", MuiIconCircleFill);
}
