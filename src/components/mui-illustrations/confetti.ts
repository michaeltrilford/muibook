import { MuiIllustration } from "./illustration";

class MuiIllustrationConfetti extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 72L31 32Q32 28 36 32L64 60Q67 63 62 65L23 78Q16 80 18 72ZM30 48L34 39L40 45L36 66L28 69ZM45 51L51 57L49 62L43 64Z M67 18q1.65 9.35 11 11q-9.35 1.65 -11 11q-1.65 -9.35 -11 -11q9.35 -1.65 11 -11Z M40 20a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M71 50a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M46 36Q54 27 51 15L56 16Q60 30 50 39ZM57 46Q62 38 76 39V43Q65 42 61 49Z";
}

if (!customElements.get("mui-illustration-confetti")) {
  customElements.define("mui-illustration-confetti", MuiIllustrationConfetti);
}
