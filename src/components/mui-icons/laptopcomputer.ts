import { MuiIcon } from "./shared/icon";

class MuiIconLaptopcomputer extends MuiIcon {
  constructor() {
    super(
      "M2.743 25.251q0-.62.44-1.06.45-.45 1.07-.45h1.99V12.079q0-1.36.76-2.1.762-.74 2.101-.74h17.803q1.37 0 2.11.74t.74 2.1v11.662h1.99q.62 0 1.06.45.45.44.45 1.06t-.45 1.06q-.44.45-1.06.45H4.253q-.62 0-1.07-.45a1.45 1.45 0 0 1-.44-1.06m6.081-1.51h18.353V12.709q0-.46-.22-.67-.22-.22-.66-.22H9.714q-.44 0-.67.22-.22.21-.22.67z",
    );
  }
}

if (!customElements.get("mui-icon-laptopcomputer")) {
  customElements.define("mui-icon-laptopcomputer", MuiIconLaptopcomputer);
}
