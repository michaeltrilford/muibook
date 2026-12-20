import { MuiIllustration } from "./illustration";

class MuiIllustrationClipboard extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M34 21V29Q34 35 40 35H56Q62 35 62 29V21H66Q73 21 73 28V71Q73 78 66 78H30Q23 78 23 71V28Q23 21 30 21Z M38 29V21H42C42 12 54 12 54 21H58V29Q58 31 56 31H40Q38 31 38 29Z M46 21a2 2 0 1 0 4 0a2 2 0 1 0 -4 0Z M31 46a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M31 58a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M44 44h17q2 0 2 2v0q0 2 -2 2h-17q-2 0 -2 -2v0q0 -2 2 -2Z M44 56h12q2 0 2 2v0q0 2 -2 2h-12q-2 0 -2 -2v0q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-clipboard")) {
  customElements.define("mui-illustration-clipboard", MuiIllustrationClipboard);
}
