import { MuiIcon } from "./shared/icon";

class MuiIconUpLeftArrow extends MuiIcon {
  constructor() {
    super(
      "m12.269 17.969-.144-2.79 1.817 1.993 10.152 10.152c1.1 1.052 2.375.989 3.283.111.861-.844 1.116-2.151-.047-3.346L17.194 13.936 15.2 12.12l2.79.145h4.716c1.323 0 2.343-.94 2.343-2.152 0-1.227-1.02-2.215-2.343-2.215h-12.43c-1.435 0-2.391.956-2.391 2.358l.016 12.431c0 1.307.987 2.344 2.23 2.344 1.212 0 2.137-1.005 2.137-2.327z",
    );
  }
}

if (!customElements.get("mui-icon-up-left-arrow")) {
  customElements.define("mui-icon-up-left-arrow", MuiIconUpLeftArrow);
}
