import { MuiIllustration } from "./illustration";

class MuiIllustrationNoActivity extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 47a30 30 0 1 0 60 0a30 30 0 1 0 -60 0Z M26 49V44H36L43 30Q45 27 47 31L53 54L57 44H70V49H61L55 64Q52 69 50 64L44 40L39 49Z";
}

if (!customElements.get("mui-illustration-no-activity")) {
  customElements.define("mui-illustration-no-activity", MuiIllustrationNoActivity);
}
