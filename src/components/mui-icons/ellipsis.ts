import { MuiIcon } from "./shared/icon";

class MuiIconEllipsis extends MuiIcon {
  constructor() {
    super("M6.616 21.5C4.628 21.5 3 19.941 3 18.007S4.628 14.5 6.616 14.5c2.002 0 3.63 1.573 3.63 3.507S8.618 21.5 6.616 21.5M18 21.5c-2.002 0-3.616-1.559-3.616-3.493S15.999 14.5 18 14.5s3.63 1.573 3.63 3.507S20.003 21.5 18 21.5m11.385 0c-2.003 0-3.631-1.559-3.631-3.493s1.628-3.507 3.63-3.507c1.988 0 3.616 1.573 3.616 3.507S31.372 21.5 29.384 21.5");
  }
}

if (!customElements.get("mui-icon-ellipsis")) {
  customElements.define("mui-icon-ellipsis", MuiIconEllipsis);
}
