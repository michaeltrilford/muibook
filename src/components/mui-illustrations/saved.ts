import { MuiIllustration } from "./illustration";

class MuiIllustrationSaved extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M10.335 33.257q-1.022 0-1.64-.672-.618-.658-.618-1.76V7.19q0-2.15 1.142-3.292 1.156-1.155 3.292-1.155h10.991q2.124 0 3.265 1.155 1.155 1.144 1.156 3.292v23.635q0 1.102-.618 1.76-.618.672-1.64.672-.645 0-1.155-.322-.51-.323-1.317-1.102l-5.079-5.066q-.107-.107-.215 0l-5.079 5.066q-.793.78-1.33 1.102-.525.322-1.155.322";
}

if (!customElements.get("mui-illustration-saved")) {
  customElements.define("mui-illustration-saved", MuiIllustrationSaved);
}
