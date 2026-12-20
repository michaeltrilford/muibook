import { MuiIllustration } from "./illustration";

class MuiIllustrationVerified extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M48 15L74 25V43Q74 65 48 79Q22 65 22 43V25Z M32 46L37 41L45 49L60 33L65 38L45 59Z";
}

if (!customElements.get("mui-illustration-verified")) {
  customElements.define("mui-illustration-verified", MuiIllustrationVerified);
}
