import { MuiIllustration } from "./illustration";

class MuiIllustrationAssistant extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M33 29h30q10 0 10 10v23q0 10 -10 10h-30q-10 0 -10 -10v-23q0 -10 10 -10Z M42 19a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z M46 25h4q0 0 0 0v4q0 0 0 0h-4q-0 0 -0 -0v-4q0 -0 0 -0Z M17 42h0q3 0 3 3v10q0 3 -3 3h0q-3 0 -3 -3v-10q0 -3 3 -3Z M79 42h0q3 0 3 3v10q0 3 -3 3h0q-3 0 -3 -3v-10q0 -3 3 -3Z M37 39h0q3 0 3 3v4q0 3 -3 3h0q-3 0 -3 -3v-4q0 -3 3 -3Z M59 39h0q3 0 3 3v4q0 3 -3 3h0q-3 0 -3 -3v-4q0 -3 3 -3Z M38 56Q48 62 58 56L60 60Q48 69 36 60Z";
}

if (!customElements.get("mui-illustration-assistant")) {
  customElements.define("mui-illustration-assistant", MuiIllustrationAssistant);
}
