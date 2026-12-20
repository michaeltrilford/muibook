import { MuiIllustration } from "./illustration";

class MuiIllustrationRain extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M30 55C11 55 11 29 29 29C34 9 64 11 66 33C84 31 84 55 68 55Z M33 59H39L30 75H24ZM48 59H54L43 79H37ZM63 59H69L60 75H54Z";
}

if (!customElements.get("mui-illustration-rain")) {
  customElements.define("mui-illustration-rain", MuiIllustrationRain);
}
