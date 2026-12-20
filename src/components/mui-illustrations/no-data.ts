import { MuiIllustration } from "./illustration";

class MuiIllustrationNoData extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M22 26a26 10 0 1 0 52 0a26 10 0 1 0 -52 0Z M33 26a15 4 0 1 0 30 0a15 4 0 1 0 -30 0Z M22 34Q48 47 74 34V47Q48 63 22 47ZM22 52Q48 68 74 52V65C74 81 22 81 22 65Z M59 64h6q2 0 2 2v0q0 2 -2 2h-6q-2 0 -2 -2v0q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-no-data")) {
  customElements.define("mui-illustration-no-data", MuiIllustrationNoData);
}
