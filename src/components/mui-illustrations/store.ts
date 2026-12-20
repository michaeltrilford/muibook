import { MuiIllustration } from "./illustration";

class MuiIllustrationStore extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M24 19H72L80 40Q80 52 66 46Q58 54 48 46Q38 54 30 46Q16 52 16 40ZM22 53Q26 53 30 51Q39 59 48 51Q57 59 66 51L74 53V75H22Z M32 58h10q2 0 2 2v8q0 2 -2 2h-10q-2 0 -2 -2v-8q0 -2 2 -2Z M55 58h9q2 0 2 2v10q0 2 -2 2h-9q-2 0 -2 -2v-10q0 -2 2 -2Z M34 24H39L36 40H30ZM57 24H62L66 40H60Z";
}

if (!customElements.get("mui-illustration-store")) {
  customElements.define("mui-illustration-store", MuiIllustrationStore);
}
