import { MuiIllustration } from "./illustration";

class MuiIllustrationLeaf extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M25 62Q11 30 45 24Q64 21 75 14Q82 80 34 69L24 80L19 75L58 35Z";
}

if (!customElements.get("mui-illustration-leaf")) {
  customElements.define("mui-illustration-leaf", MuiIllustrationLeaf);
}
