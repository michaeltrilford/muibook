import { MuiIcon } from "./shared/icon";

class MuiIconPlayRectangle extends MuiIcon {
  constructor() {
    super("M7.67 30.18c-2.974 0-4.673-1.687-4.673-4.66V10.48c0-2.973 1.699-4.66 4.672-4.66h20.662c2.986 0 4.672 1.687 4.672 4.66v15.04c0 2.973-1.686 4.66-4.672 4.66zm.524-3.86h19.625c.874 0 1.324-.4 1.324-1.35V11.03c0-.95-.45-1.337-1.324-1.337H8.194c-.887 0-1.337.387-1.337 1.336v13.942c0 .949.45 1.349 1.337 1.349m8.057-3.398c-.962.575-2.099.062-2.099-1.087v-7.72c0-1.15 1.125-1.662 2.1-1.087l6.383 3.76a1.367 1.367 0 0 1 0 2.374z");
  }
}

if (!customElements.get("mui-icon-play-rectangle")) {
  customElements.define("mui-icon-play-rectangle", MuiIconPlayRectangle);
}
