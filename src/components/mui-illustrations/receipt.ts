import { MuiIllustration } from "./illustration";

class MuiIllustrationReceipt extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M24 16L32 21L40 16L48 21L56 16L64 21L72 16V78L64 73L56 78L48 73L40 78L32 73L24 78Z M34 31h28q2 0 2 2v0q0 2 -2 2h-28q-2 0 -2 -2v0q0 -2 2 -2Z M34 42h14q2 0 2 2v0q0 2 -2 2h-14q-2 0 -2 -2v0q0 -2 2 -2Z M57 42h5q2 0 2 2v0q0 2 -2 2h-5q-2 0 -2 -2v0q0 -2 2 -2Z M34 56h28q2 0 2 2v1q0 2 -2 2h-28q-2 0 -2 -2v-1q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-receipt")) {
  customElements.define("mui-illustration-receipt", MuiIllustrationReceipt);
}
