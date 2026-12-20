import { MuiIllustration } from "./illustration";

class MuiIllustrationSavings extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 47Q18 29 41 29Q51 28 57 31L69 25L67 39Q72 42 72 47H79V61H71L64 68V76H54V71H37V76H27V67Q18 60 18 47Z M34 36h14q2 0 2 2v0q0 2 -2 2h-14q-2 0 -2 -2v0q0 -2 2 -2Z M58 47a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M33 18a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z M41 14h0q2 0 2 2v4q0 2 -2 2h0q-2 0 -2 -2v-4q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-savings")) {
  customElements.define("mui-illustration-savings", MuiIllustrationSavings);
}
