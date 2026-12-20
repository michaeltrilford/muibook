import { MuiIllustration } from "./illustration";

class MuiIllustrationNotes extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M22 24Q22 17 29 17H67Q74 17 74 24V54H58Q52 54 52 60V76H29Q22 76 22 69ZM56 75V61Q56 58 59 58H73Z M33 29h30q2 0 2 2v0q0 2 -2 2h-30q-2 0 -2 -2v0q0 -2 2 -2Z M33 39h23q2 0 2 2v0q0 2 -2 2h-23q-2 0 -2 -2v0q0 -2 2 -2Z M33 49h11q2 0 2 2v0q0 2 -2 2h-11q-2 0 -2 -2v0q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-notes")) {
  customElements.define("mui-illustration-notes", MuiIllustrationNotes);
}
