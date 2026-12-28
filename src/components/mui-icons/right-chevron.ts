import { MuiIcon } from "./shared/icon";

class MuiIconRightChevron extends MuiIcon {
  constructor() {
    super("M27.214 18c0 .813-.288 1.482-.983 2.15l-9.664 9.467c-.498.498-1.075.721-1.77.721-1.416 0-2.583-1.154-2.583-2.556 0-.709.302-1.364.84-1.902l8.168-7.893-8.169-7.867c-.55-.538-.839-1.207-.839-1.901 0-1.39 1.167-2.557 2.583-2.557.708 0 1.272.236 1.77.72l9.664 9.468c.682.668.97 1.324.983 2.15");
  }
}

if (!customElements.get("mui-icon-right-chevron")) {
  customElements.define("mui-icon-right-chevron", MuiIconRightChevron);
}
