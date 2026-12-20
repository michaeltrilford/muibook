import { MuiIllustration } from "./illustration";

class MuiIllustrationNoResults extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M43 16 C56.81 16 68 27.19 68 41 C68 46.7 66.1 51.9 63.75 55 L77.75 69 C82.45 73.7 75.7 80.45 71 75.75 L57 61.75 C52.3 65.2 47.8 66 43 66 C29.19 66 18 54.81 18 41 C18 27.19 29.19 16 43 16 Z M43 22 C32.51 22 24 30.51 24 41 C24 51.49 32.51 60 43 60 C53.49 60 62 51.49 62 41 C62 30.51 53.49 22 43 22 Z M40 41 L35 36 C33 34 36 31 38 33 L43 38 L48 33 C50 31 53 34 51 36 L46 41 L51 46 C53 48 50 51 48 49 L43 44 L38 49 C36 51 33 48 35 46 Z";
}

if (!customElements.get("mui-illustration-no-results")) {
  customElements.define("mui-illustration-no-results", MuiIllustrationNoResults);
}
