import { MuiIllustration } from "./illustration";

class MuiIllustrationEmptyDocument extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M25 22 Q25 15 32 15 L51 15 L51 29 Q51 35 57 35 L71 35 L71 71 Q71 78 64 78 L32 78 Q25 78 25 71 Z M55 16 L70 31 L58 31 Q55 31 55 28 Z M35 46 Q35 44 37 44 L59 44 C61.67 44 61.67 48 59 48 L37 48 Q35 48 35 46 Z M35 56 Q35 54 37 54 L49 54 C51.67 54 51.67 58 49 58 L37 58 Q35 58 35 56 Z";
}

if (!customElements.get("mui-illustration-empty-document")) {
  customElements.define("mui-illustration-empty-document", MuiIllustrationEmptyDocument);
}
