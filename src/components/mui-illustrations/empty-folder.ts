import { MuiIllustration } from "./illustration";

class MuiIllustrationEmptyFolder extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 41 L18 27 Q18 21 24 21 L36 21 Q39 21 41 23 L46 28 L70 28 Q77 28 77 35 L77 36 Z M16 51 Q15.5 45 21.5 44.5 L73 40 Q80 39.4 79.2 46.4 L76 68 Q75 75 68 75 L28 75 Q21 75 20 68 Z M28 52 Q27.8 50 30 49.8 L46 48.4 C48.7 48.2 49.1 52.2 46.4 52.4 L30.4 53.8 Q28.2 54 28 52 Z";
}

if (!customElements.get("mui-illustration-empty-folder")) {
  customElements.define("mui-illustration-empty-folder", MuiIllustrationEmptyFolder);
}
