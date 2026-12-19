import { MuiIcon } from "./shared/icon";

class MuiIconMapPin extends MuiIcon {
  constructor() {
    super(
      "M11.906 9.586c0 2.74 1.78 5.063 4.243 5.849V28.25c0 3.353 1.222 5.989 1.85 5.989.63 0 1.834-2.618 1.834-5.989V15.435c2.479-.768 4.26-3.109 4.26-5.849 0-3.37-2.706-6.111-6.093-6.111s-6.094 2.741-6.094 6.111m4.382.383c-1.1 0-2.077-.977-2.077-2.095 0-1.135.977-2.094 2.077-2.094 1.153 0 2.078.96 2.078 2.094 0 1.118-.925 2.095-2.078 2.095",
    );
  }
}

if (!customElements.get("mui-icon-map-pin")) {
  customElements.define("mui-icon-map-pin", MuiIconMapPin);
}
