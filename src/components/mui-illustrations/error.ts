import { MuiIllustration } from "./illustration";

class MuiIllustrationError extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 47a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z M34 38L39 33L48 42L57 33L62 38L53 47L62 56L57 61L48 52L39 61L34 56L43 47Z";
}

if (!customElements.get("mui-illustration-error")) {
  customElements.define("mui-illustration-error", MuiIllustrationError);
}
