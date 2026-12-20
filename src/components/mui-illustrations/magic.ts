import { MuiIllustration } from "./illustration";

class MuiIllustrationMagic extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M19 67L57 29Q60 26 63 29L70 36Q73 39 70 42L32 80Q29 83 26 80L19 73Q16 70 19 67ZM51 41L57 47L66 38L60 32Z M31 18q1.95 11.05 13 13q-11.05 1.95 -13 13q-1.95 -11.05 -13 -13q11.05 -1.95 13 -13Z M71 54q1.2 6.8 8 8q-6.8 1.2 -8 8q-1.2 -6.8 -8 -8q6.8 -1.2 8 -8Z M49 14q0.75 4.25 5 5q-4.25 0.75 -5 5q-0.75 -4.25 -5 -5q4.25 -0.75 5 -5Z";
}

if (!customElements.get("mui-illustration-magic")) {
  customElements.define("mui-illustration-magic", MuiIllustrationMagic);
}
