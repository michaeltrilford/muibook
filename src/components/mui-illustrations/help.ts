import { MuiIllustration } from "./illustration";

class MuiIllustrationHelp extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 47a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z M34 39C34 20 63 21 63 38C63 49 51 48 51 56H44C44 43 56 46 56 38C56 30 41 30 41 39Z M43.5 65a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z";
}

if (!customElements.get("mui-illustration-help")) {
  customElements.define("mui-illustration-help", MuiIllustrationHelp);
}
