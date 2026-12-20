import { MuiIllustration } from "./illustration";

class MuiIllustrationParcel extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M19 31L47 17L60 23L32 37ZM37 40L65 26L77 32L49 46ZM19 36L30 42V54L36 57V45L46 50V79L19 65ZM50 50L77 37V65L50 79Z M58 58L71 52V57L58 63Z";
}

if (!customElements.get("mui-illustration-parcel")) {
  customElements.define("mui-illustration-parcel", MuiIllustrationParcel);
}
