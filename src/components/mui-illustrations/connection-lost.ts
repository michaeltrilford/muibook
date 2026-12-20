import { MuiIllustration } from "./illustration";

class MuiIllustrationConnectionLost extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M26 36H68V44Q68 60 50 62V69Q50 78 40 78H30V72H39Q44 72 44 68V62Q26 60 26 44Z M37 18h0q3 0 3 3v9q0 3 -3 3h0q-3 0 -3 -3v-9q0 -3 3 -3Z M57 18h0q3 0 3 3v9q0 3 -3 3h0q-3 0 -3 -3v-9q0 -3 3 -3Z M36 43h21q2 0 2 2v0q0 2 -2 2h-21q-2 0 -2 -2v0q0 -2 2 -2Z M70 28L76 20L79 23L73 31ZM17 23L20 20L26 28L23 31Z";
}

if (!customElements.get("mui-illustration-connection-lost")) {
  customElements.define("mui-illustration-connection-lost", MuiIllustrationConnectionLost);
}
