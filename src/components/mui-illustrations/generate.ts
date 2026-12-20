import { MuiIllustration } from "./illustration";

class MuiIllustrationGenerate extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M41 24q3.9 22.1 26 26q-22.1 3.9 -26 26q-3.9 -22.1 -26 -26q22.1 -3.9 26 -26Z M66 14q1.65 9.35 11 11q-9.35 1.65 -11 11q-1.65 -9.35 -11 -11q9.35 -1.65 11 -11Z M68 59q1.2 6.8 8 8q-6.8 1.2 -8 8q-1.2 -6.8 -8 -8q6.8 -1.2 8 -8Z";
}

if (!customElements.get("mui-illustration-generate")) {
  customElements.define("mui-illustration-generate", MuiIllustrationGenerate);
}
