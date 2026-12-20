import { MuiIllustration } from "./illustration";

class MuiIllustrationDelivery extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M16 31Q16 25 22 25H52V58H16ZM56 34H68L80 49V62H76Q69 52 60 61H56ZM61 39V49H74L66 39Z M22 68a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z M27 68a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M60 68a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z M65 68a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z M25 35h16q2 0 2 2v0q0 2 -2 2h-16q-2 0 -2 -2v0q0 -2 2 -2Z M25 44h9q2 0 2 2v0q0 2 -2 2h-9q-2 0 -2 -2v0q0 -2 2 -2Z";
}

if (!customElements.get("mui-illustration-delivery")) {
  customElements.define("mui-illustration-delivery", MuiIllustrationDelivery);
}
