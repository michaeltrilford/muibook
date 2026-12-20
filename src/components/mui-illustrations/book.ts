import { MuiIllustration } from "./illustration";

class MuiIllustrationBook extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M17 23Q33 18 46 27V74Q32 65 17 70ZM50 27Q63 18 79 23V70Q64 65 50 74Z M23 33Q31 31 40 35V39Q31 35 23 37ZM23 44Q31 42 40 46V50Q31 46 23 48ZM56 35Q65 31 73 33V37Q65 35 56 39ZM56 46Q65 42 73 44V48Q65 46 56 50Z";
}

if (!customElements.get("mui-illustration-book")) {
  customElements.define("mui-illustration-book", MuiIllustrationBook);
}
