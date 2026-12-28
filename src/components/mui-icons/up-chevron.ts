import { MuiIcon } from "./shared/icon";

class MuiIconUpChevron extends MuiIcon {
  constructor() {
    super("m6.701 19.368 9.208-9.399C16.572 9.293 17.209 9 18 9c.816.013 1.441.306 2.104.97l9.195 9.398c.484.484.701 1.033.701 1.721 0 1.378-1.122 2.513-2.487 2.513a2.47 2.47 0 0 1-1.836-.817l-7.651-7.944-7.69 7.944c-.523.536-1.16.817-1.85.817C7.123 23.602 6 22.466 6 21.089c0-.676.23-1.237.701-1.721");
  }
}

if (!customElements.get("mui-icon-up-chevron")) {
  customElements.define("mui-icon-up-chevron", MuiIconUpChevron);
}
