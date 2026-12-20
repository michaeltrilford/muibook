import { MuiIllustration } from "./illustration";

class MuiIllustrationBrokenLink extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M32 39L38 45L28 55C19 64 32 76 41 67L51 57L57 63L47 73C30 90 6 66 22 49ZM64 54L58 48L68 38C77 29 64 17 55 26L45 36L39 30L49 20C66 3 90 27 74 44ZM25 20L29 18L34 29L30 31ZM62 64L66 62L71 73L67 75Z";
}

if (!customElements.get("mui-illustration-broken-link")) {
  customElements.define("mui-illustration-broken-link", MuiIllustrationBrokenLink);
}
