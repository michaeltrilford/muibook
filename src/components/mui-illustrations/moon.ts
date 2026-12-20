import { MuiIllustration } from "./illustration";

class MuiIllustrationMoon extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M46 17C4 22 11 82 53 76Q71 73 78 54C45 68 28 36 46 17Z M63 19q1.8 10.2 12 12q-10.2 1.8 -12 12q-1.8 -10.2 -12 -12q10.2 -1.8 12 -12Z M50 46a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z";
}

if (!customElements.get("mui-illustration-moon")) {
  customElements.define("mui-illustration-moon", MuiIllustrationMoon);
}
