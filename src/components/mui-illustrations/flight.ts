import { MuiIllustration } from "./illustration";

class MuiIllustrationFlight extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M44 23C44 11 52 11 52 23L53 35L78 51V58L53 49L52 66L62 73V78L48 75L34 78V73L44 66L43 49L18 58V51L43 35Z";
}

if (!customElements.get("mui-illustration-flight")) {
  customElements.define("mui-illustration-flight", MuiIllustrationFlight);
}
