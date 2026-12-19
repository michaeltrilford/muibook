import { MuiIcon } from "./shared/icon";

class MuiIconDocument extends MuiIcon {
  constructor() {
    super(
      "M11.298 31.845h13.404c2.911 0 4.511-1.615 4.511-4.527V16.057c0-2.064-.304-3.088-1.616-4.416l-5.807-5.87c-1.279-1.296-2.35-1.616-4.286-1.616h-6.206c-2.912 0-4.511 1.617-4.511 4.543v18.62c0 2.927 1.6 4.526 4.51 4.526m.415-3.472c-.991 0-1.455-.495-1.455-1.438V9.082c0-.944.464-1.455 1.455-1.455h4.783v5.966c0 2.271 1.088 3.343 3.359 3.343h5.887v9.999c0 .943-.464 1.438-1.472 1.438zm8.399-14.268c-.529 0-.769-.255-.769-.784V7.898l6.127 6.207z",
    );
  }
}

if (!customElements.get("mui-icon-document")) {
  customElements.define("mui-icon-document", MuiIconDocument);
}
