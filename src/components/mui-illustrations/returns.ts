import { MuiIllustration } from "./illustration";

class MuiIllustrationReturns extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M17 33L34 16V26H57Q75 26 75 46H69Q69 32 56 32H34V43ZM21 48H75V71Q75 77 69 77H27Q21 77 21 71Z M42 53h12q3 0 3 3v0q0 3 -3 3h-12q-3 0 -3 -3v0q0 -3 3 -3Z M31 67h10q2 0 2 2v0q0 2 -2 2h-10q-2 0 -2 -2v0q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-returns")) {
  customElements.define("mui-illustration-returns", MuiIllustrationReturns);
}
