import { MuiIllustration } from "./illustration";

class MuiIllustrationGraduation extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M14 35L48 18L82 35L48 52ZM26 46L48 57L70 46V62Q48 79 26 62ZM75 44L79 42V60L81 69H73L75 60Z M42 35a6 3 0 1 0 12 0a6 3 0 1 0 -12 0Z";
}

if (!customElements.get("mui-illustration-graduation")) {
  customElements.define("mui-illustration-graduation", MuiIllustrationGraduation);
}
