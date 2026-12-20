import { MuiIllustration } from "./illustration";

class MuiIllustrationTransactions extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 31Q18 28 21 28H57V17Q57 14 60 16L78 32L60 48Q57 50 57 47V36H21Q18 36 18 33ZM78 63Q78 66 75 66H39V77Q39 80 36 78L18 62L36 46Q39 44 39 47V58H75Q78 58 78 61Z";
}

if (!customElements.get("mui-illustration-transactions")) {
  customElements.define("mui-illustration-transactions", MuiIllustrationTransactions);
}
