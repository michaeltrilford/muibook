import { MuiIllustration } from "./illustration";

class MuiIllustrationAnnouncement extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M15 41Q15 36 20 36H33V57H20Q15 57 15 52ZM37 36L65 20V73L37 57ZM23 61H34L40 75H29Z M71 44h7q2 0 2 2v1q0 2 -2 2h-7q-2 0 -2 -2v-1q0 -2 2 -2Z M69 32L76 25L79 29L72 36ZM69 61L72 57L79 64L76 68Z";
}

if (!customElements.get("mui-illustration-announcement")) {
  customElements.define("mui-illustration-announcement", MuiIllustrationAnnouncement);
}
