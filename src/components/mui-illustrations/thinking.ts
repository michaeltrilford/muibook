import { MuiIllustration } from "./illustration";

class MuiIllustrationThinking extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M24 56C8 48 17 28 30 29C34 12 59 11 65 28C82 29 84 54 68 57Q64 66 51 61Q38 69 24 56Z M31.5 42a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z M44.5 42a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z M57.5 42a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0Z M25 69a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z M18.5 77a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0Z";
}

if (!customElements.get("mui-illustration-thinking")) {
  customElements.define("mui-illustration-thinking", MuiIllustrationThinking);
}
