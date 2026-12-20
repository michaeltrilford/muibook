import { MuiIllustration } from "./illustration";

class MuiIllustrationPageNotFound extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M24 23Q24 15 32 15H51V30Q51 36 57 36H72V70Q72 78 64 78H32Q24 78 24 70ZM55 16L71 32H58Q55 32 55 29Z M37 49C37 35 60 35 60 48C60 56 51 55 51 61H45C45 52 54 53 54 48C54 42 43 42 43 49Z M45 68a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z";
}

if (!customElements.get("mui-illustration-page-not-found")) {
  customElements.define("mui-illustration-page-not-found", MuiIllustrationPageNotFound);
}
