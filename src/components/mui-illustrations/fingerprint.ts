import { MuiIllustration } from "./illustration";

class MuiIllustrationFingerprint extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M20 50C17 5 79 5 76 50H71C74 12 22 12 25 50ZM24 66C36 57 23 29 48 29C76 29 59 63 72 62L71 67C50 66 71 34 48 34C29 34 43 57 28 70ZM34 74C46 59 33 39 48 39C64 39 49 64 64 72L60 76C44 65 58 44 48 44C40 44 51 62 39 77Z M48 49h0q2 0 2 2v9q0 2 -2 2h0q-2 0 -2 -2v-9q0 -2 2 -2Z M46 73a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z";
}

if (!customElements.get("mui-illustration-fingerprint")) {
  customElements.define("mui-illustration-fingerprint", MuiIllustrationFingerprint);
}
