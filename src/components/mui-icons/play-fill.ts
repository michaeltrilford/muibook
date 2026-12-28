import { MuiIcon } from "./shared/icon";

class MuiIconPlayFill extends MuiIcon {
  constructor() {
    super("M9 26.96V7.836q0-1.034.51-1.516a1.68 1.68 0 0 1 1.212-.496q.62 0 1.268.358l16.052 9.384q.854.495 1.185.895.345.386.344.937 0 .537-.344.937-.33.4-1.185.896L11.99 28.614q-.647.358-1.268.358a1.68 1.68 0 0 1-1.212-.496Q9 27.981 9 26.96");
  }
}

if (!customElements.get("mui-icon-play-fill")) {
  customElements.define("mui-icon-play-fill", MuiIconPlayFill);
}
