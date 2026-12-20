import { MuiIllustration } from "./illustration";

class MuiIllustrationSupport extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M19 43C19 5 77 5 77 43H71C71 13 25 13 25 43Z M22 46h4q5 0 5 5v9q0 5 -5 5h-4q-5 0 -5 -5v-9q0 -5 5 -5Z M66 46H73Q79 46 79 52V59Q79 65 73 65Q70 76 56 76V71Q64 71 67 65H65V46Z M44 69h5q4 0 4 4v1q0 4 -4 4h-5q-4 0 -4 -4v-1q0 -4 4 -4Z";
}

if (!customElements.get("mui-illustration-support")) {
  customElements.define("mui-illustration-support", MuiIllustrationSupport);
}
