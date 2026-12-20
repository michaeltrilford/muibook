import { MuiIllustration } from "./illustration";

class MuiIllustrationEmptyInbox extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 54 Q18 51 20 48 L29 35 Q31 32 35 32 L61 32 Q65 32 67 35 L76 48 Q78 51 78 54 L78 69 Q78 76 71 76 L25 76 Q18 76 18 69 Z M24 51 L37 51 Q39 51 39.5 53 C41 62 55 62 56.5 53 Q57 51 59 51 L72 51 L63 38 Q62 36.5 60 36.5 L36 36.5 Q34 36.5 33 38 Z M46 18 C46 15.33 50 15.33 50 18 L50 24 C50 26.67 46 26.67 46 24 Z M32 22 C30.3 20 33.3 17.4 35 19.4 L39 24.2 C40.7 26.2 37.7 28.8 36 26.8 Z M61 19.4 C62.7 17.4 65.7 20 64 22 L60 26.8 C58.3 28.8 55.3 26.2 57 24.2 Z";
}

if (!customElements.get("mui-illustration-empty-inbox")) {
  customElements.define("mui-illustration-empty-inbox", MuiIllustrationEmptyInbox);
}
