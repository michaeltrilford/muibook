import { MuiIllustration } from "./illustration";

class MuiIllustrationPassport extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M30 16h36q6 0 6 6v50q0 6 -6 6h-36q-6 0 -6 -6v-50q0 -6 6 -6Z M32 41a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z M36 41a12 12 0 1 0 24 0a12 12 0 1 0 -24 0Z M33 64h30q2 0 2 2v0q0 2 -2 2h-30q-2 0 -2 -2v0q0 -2 2 -2Z M38 40H43Q43 34 46 31Q43 31 41 34L39 33Q48 24 57 33L55 34Q53 31 50 31Q53 34 53 40H58V42H53Q53 49 48 52Q43 49 43 42H38ZM46 40H50Q50 36 48 33Q46 36 46 40ZM46 42Q46 46 48 49Q50 46 50 42Z";
}

if (!customElements.get("mui-illustration-passport")) {
  customElements.define("mui-illustration-passport", MuiIllustrationPassport);
}
