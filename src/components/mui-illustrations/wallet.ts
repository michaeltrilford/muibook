import { MuiIllustration } from "./illustration";

class MuiIllustrationWallet extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M19 37Q19 31 25 31H69Q76 31 76 38V42H61Q51 42 51 53Q51 64 61 64H76V68Q76 75 69 75H26Q19 75 19 68ZM22 27L59 16Q64 15 65 20L67 27Z M61 46h12q6 0 6 6v2q0 6 -6 6h-12q-6 0 -6 -6v-2q0 -6 6 -6Z M60 53a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z";
}

if (!customElements.get("mui-illustration-wallet")) {
  customElements.define("mui-illustration-wallet", MuiIllustrationWallet);
}
