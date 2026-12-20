import { MuiIllustration } from "./illustration";

class MuiIllustrationFeedback extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 31Q18 22 27 22H69Q78 22 78 31V56Q78 65 69 65H45L29 77V65H27Q18 65 18 56Z M35 37a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M55 37a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M34 47Q48 61 62 47L65 50Q48 68 31 50Z";
}

if (!customElements.get("mui-illustration-feedback")) {
  customElements.define("mui-illustration-feedback", MuiIllustrationFeedback);
}
