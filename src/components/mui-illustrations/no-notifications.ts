import { MuiIllustration } from "./illustration";

class MuiIllustrationNoNotifications extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M20 64 C20 59 28 57 28 40 Q28 23 44 20 L44 19 C44 13.67 52 13.67 52 19 L52 20 Q68 23 68 40 C68 57 76 59 76 64 Q76 68 71 68 L25 68 Q20 68 20 64 Z M39 71 L57 71 C55 81 41 81 39 71 Z M35 43 Q33 43 33 41 Q33 30 42 27 C44.7 26 46 30 43 31 Q37 33 37 41 Q37 43 35 43 Z";
}

if (!customElements.get("mui-illustration-no-notifications")) {
  customElements.define("mui-illustration-no-notifications", MuiIllustrationNoNotifications);
}
