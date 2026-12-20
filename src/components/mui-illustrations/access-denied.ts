import { MuiIllustration } from "./illustration";

class MuiIllustrationAccessDenied extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 47a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z M33 43h30q4 0 4 4v0q0 4 -4 4h-30q-4 0 -4 -4v0q0 -4 4 -4Z";
}

if (!customElements.get("mui-illustration-access-denied")) {
  customElements.define("mui-illustration-access-denied", MuiIllustrationAccessDenied);
}
