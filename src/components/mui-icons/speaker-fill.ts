import { MuiIcon } from "./shared/icon";

class MuiIconSpeakerFill extends MuiIcon {
  constructor() {
    super(
      "M26.04 33.257q-.748 0-1.398-.3-.633-.3-1.348-.982l-6.742-6.326a.5.5 0 0 0-.333-.116H11.59q-2.048 0-3.147-1.132-1.098-1.149-1.098-3.313v-6.16q0-2.147 1.098-3.279 1.1-1.149 3.147-1.149h4.644a.53.53 0 0 0 .333-.133l6.726-6.276q.765-.732 1.381-1.032.617-.315 1.332-.316 1.15 0 1.898.782.75.766.75 1.881V30.66q0 1.1-.75 1.848-.749.75-1.864.75",
    );
  }
}

if (!customElements.get("mui-icon-speaker-fill")) {
  customElements.define("mui-icon-speaker-fill", MuiIconSpeakerFill);
}
