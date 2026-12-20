import { MuiIllustration } from "./illustration";

class MuiIllustrationBoardingPass extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M16 31Q16 25 22 25H74Q80 25 80 31V41C72 41 72 53 80 53V63Q80 69 74 69H22Q16 69 16 63V53C24 53 24 41 16 41Z M27 45H36L43 33H48L44 45H53V49H44L48 61H43L36 49H27Z M60 30h1q1 0 1 1v6q0 1 -1 1h-1q-1 0 -1 -1v-6q0 -1 1 -1Z M60 43h1q1 0 1 1v6q0 1 -1 1h-1q-1 0 -1 -1v-6q0 -1 1 -1Z M60 56h1q1 0 1 1v6q0 1 -1 1h-1q-1 0 -1 -1v-6q0 -1 1 -1Z M68 35h1q1 0 1 1v22q0 1 -1 1h-1q-1 0 -1 -1v-22q0 -1 1 -1Z";
}

if (!customElements.get("mui-illustration-boarding-pass")) {
  customElements.define("mui-illustration-boarding-pass", MuiIllustrationBoardingPass);
}
