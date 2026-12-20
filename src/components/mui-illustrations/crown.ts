import { MuiIllustration } from "./illustration";

class MuiIllustrationCrown extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 34L34 45L48 24L62 45L78 34L72 62H24Z M28 66h40q3 0 3 3v1q0 3 -3 3h-40q-3 0 -3 -3v-1q0 -3 3 -3Z M14 27a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M44 17a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M74 27a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M48 40L54 48L48 56L42 48Z";
}

if (!customElements.get("mui-illustration-crown")) {
  customElements.define("mui-illustration-crown", MuiIllustrationCrown);
}
