import { MuiIcon } from "./shared/icon";

class MuiIconDownArrow extends MuiIcon {
  constructor() {
    super(
      "M18 30.857c.661 0 1.358-.272 1.8-.712l8.519-8.539c.51-.492.764-1.103.764-1.748 0-1.392-1.002-2.36-2.308-2.36-.763 0-1.307.357-1.748.816L22.14 21.2l-1.833 2.224.136-2.885V7.722c0-1.544-.985-2.58-2.445-2.58-1.476 0-2.46 1.036-2.46 2.58v12.816l.136 2.885-1.834-2.224-2.85-2.885c-.46-.459-1.003-.815-1.766-.815-1.308 0-2.308.967-2.308 2.36 0 .644.272 1.255.763 1.747l8.52 8.539c.425.44 1.137.712 1.8.712",
    );
  }
}

if (!customElements.get("mui-icon-down-arrow")) {
  customElements.define("mui-icon-down-arrow", MuiIconDownArrow);
}
