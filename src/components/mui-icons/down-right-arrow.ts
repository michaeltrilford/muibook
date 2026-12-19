import { MuiIcon } from "./shared/icon";

class MuiIconDownRightArrow extends MuiIcon {
  constructor() {
    super(
      "M8.623 8.565c-.861.844-1.115 2.151.047 3.347l10.137 10.152 1.992 1.817-2.773-.145h-4.718c-1.338 0-2.358.94-2.358 2.136 0 1.243 1.02 2.231 2.343 2.231H25.74c1.435 0 2.374-.956 2.374-2.358V13.314c0-1.307-1.003-2.344-2.231-2.344s-2.152 1.005-2.152 2.327v4.734l.144 2.79-1.817-1.993L11.906 8.676c-1.1-1.052-2.375-.989-3.283-.111",
    );
  }
}

if (!customElements.get("mui-icon-down-right-arrow")) {
  customElements.define("mui-icon-down-right-arrow", MuiIconDownRightArrow);
}
