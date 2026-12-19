import { MuiIcon } from "./shared/icon";

class MuiIconEnvelope extends MuiIcon {
  constructor() {
    super(
      "M6.995 29.137h22.244c2.632 0 4.19-1.558 4.19-4.377V11.24c0-2.835-1.558-4.377-4.41-4.377H6.762c-2.632 0-4.19 1.542-4.19 4.377v13.52c0 2.82 1.574 4.377 4.424 4.377m10.062-10.731-9.33-8.428H28.29l-9.347 8.428c-.296.264-.608.404-.935.404s-.638-.14-.95-.404m6.994-.95 6.262-5.655v11.916zM5.687 11.8l6.276 5.654-6.276 6.262zm12.32 9.844c.95 0 1.745-.327 2.601-1.106l1.403-1.262 6.76 6.745H7.245l6.744-6.745 1.417 1.262c.841.779 1.636 1.106 2.601 1.106",
    );
  }
}

if (!customElements.get("mui-icon-envelope")) {
  customElements.define("mui-icon-envelope", MuiIconEnvelope);
}
