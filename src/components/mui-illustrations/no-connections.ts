import { MuiIllustration } from "./illustration";

class MuiIllustrationNoConnections extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M37 26a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z M17 65a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z M57 65a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z M31 51L27 49L35 34L39 36ZM57 36L61 34L69 49L65 51Z M45 63h6q2 0 2 2v0q0 2 -2 2h-6q-2 0 -2 -2v0q0 -2 2 -2Z M44 26a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M24 65a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z M64 65a4 4 0 1 0 8 0a4 4 0 1 0 -8 0Z";
}

if (!customElements.get("mui-illustration-no-connections")) {
  customElements.define("mui-illustration-no-connections", MuiIllustrationNoConnections);
}
