import { MuiIllustration } from "./illustration";

class MuiIllustrationPrivacy extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M16 47Q48 1 80 47Q48 93 16 47Z M32 47a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z M37 47a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z M48.5 43a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z";
}

if (!customElements.get("mui-illustration-privacy")) {
  customElements.define("mui-illustration-privacy", MuiIllustrationPrivacy);
}
