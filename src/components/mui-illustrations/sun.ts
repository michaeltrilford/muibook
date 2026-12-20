import { MuiIllustration } from "./illustration";

class MuiIllustrationSun extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M29 47a19 19 0 1 0 38 0a19 19 0 1 0 -38 0Z M48 14h0q3 0 3 3v4q0 3 -3 3h0q-3 0 -3 -3v-4q0 -3 3 -3Z M48 70h0q3 0 3 3v4q0 3 -3 3h0q-3 0 -3 -3v-4q0 -3 3 -3Z M18 44h4q3 0 3 3v0q0 3 -3 3h-4q-3 0 -3 -3v0q0 -3 3 -3Z M74 44h4q3 0 3 3v0q0 3 -3 3h-4q-3 0 -3 -3v0q0 -3 3 -3Z M22 25L26 21L33 28L29 32ZM63 28L70 21L74 25L67 32ZM22 69L29 62L33 66L26 73ZM63 66L67 62L74 69L70 73Z";
}

if (!customElements.get("mui-illustration-sun")) {
  customElements.define("mui-illustration-sun", MuiIllustrationSun);
}
