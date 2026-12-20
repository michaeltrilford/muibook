import { MuiIllustration } from "./illustration";

class MuiIllustrationPencil extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M23 52L54 21L74 41L43 72ZM57 18L60 15Q66 10 71 15L80 24Q85 29 80 35L77 38ZM21 56L39 74L18 79Q15 80 16 76ZM34 53L55 32L58 35L37 56Z";
}

if (!customElements.get("mui-illustration-pencil")) {
  customElements.define("mui-illustration-pencil", MuiIllustrationPencil);
}
