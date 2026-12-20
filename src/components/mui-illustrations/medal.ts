import { MuiIllustration } from "./illustration";

class MuiIllustrationMedal extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M19 16H35L45 33L32 38ZM61 16H77L64 38L51 33Z M27 58a21 21 0 1 0 42 0a21 21 0 1 0 -42 0Z M48 43L52 53L63 54L55 61L57 72L48 66L39 72L41 61L33 54L44 53Z";
}

if (!customElements.get("mui-illustration-medal")) {
  customElements.define("mui-illustration-medal", MuiIllustrationMedal);
}
