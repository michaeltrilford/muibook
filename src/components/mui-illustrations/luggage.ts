import { MuiIllustration } from "./illustration";

class MuiIllustrationLuggage extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M32 28h32q8 0 8 8v29q0 8 -8 8h-32q-8 0 -8 -8v-29q0 -8 8 -8Z M37 25V18Q37 13 42 13H54Q59 13 59 18V25H54V18H42V25Z M36 37h0q2 0 2 2v22q0 2 -2 2h0q-2 0 -2 -2v-22q0 -2 2 -2Z M48 37h0q2 0 2 2v22q0 2 -2 2h0q-2 0 -2 -2v-22q0 -2 2 -2Z M60 37h0q2 0 2 2v22q0 2 -2 2h0q-2 0 -2 -2v-22q0 -2 2 -2Z M31 78a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M59 78a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z";
}

if (!customElements.get("mui-illustration-luggage")) {
  customElements.define("mui-illustration-luggage", MuiIllustrationLuggage);
}
