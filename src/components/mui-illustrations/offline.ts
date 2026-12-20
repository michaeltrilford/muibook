import { MuiIllustration } from "./illustration";

class MuiIllustrationOffline extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M37 28 C48 18 67 25 68 41 C83 44 86 63 75 66 Z M61 68 L31 68 C10 68 10 41 28 39 Q28 36 29 36 Z M19 22 C16 19 20 15 23 18 L76 71 C79 74 75 78 72 75 Z";
}

if (!customElements.get("mui-illustration-offline")) {
  customElements.define("mui-illustration-offline", MuiIllustrationOffline);
}
