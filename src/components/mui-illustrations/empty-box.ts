import { MuiIllustration } from "./illustration";

class MuiIllustrationEmptyBox extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M24 31L48 20L72 31L48 42ZM15 43L22 35L45 46L37 54ZM51 46L74 35L81 43L59 54ZM23 52L38 59L46 51V78L26 68Q23 67 23 64ZM50 51L58 59L73 52V64Q73 67 70 68L50 78Z";
}

if (!customElements.get("mui-illustration-empty-box")) {
  customElements.define("mui-illustration-empty-box", MuiIllustrationEmptyBox);
}
