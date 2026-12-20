import { MuiIllustration } from "./illustration";

class MuiIllustrationNoFavourites extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M48 31 C37 13 17 21 17 39 C17 54 33 67 45 75 Q48 77 51 75 C63 67 79 54 79 39 C79 21 59 13 48 31 Z M48 69 C36 61 23 49 23 39 C23 26 37 22 45 38 Q48 44 51 38 C59 22 73 26 73 39 C73 49 60 61 48 69 Z";
}

if (!customElements.get("mui-illustration-no-favourites")) {
  customElements.define("mui-illustration-no-favourites", MuiIllustrationNoFavourites);
}
