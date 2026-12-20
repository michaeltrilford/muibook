import { MuiIllustration } from "./illustration";

class MuiIllustrationLocation extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M5.494 19.612q-.95 0-1.581-.421a2.6 2.6 0 0 1-.919-1.084 2.8 2.8 0 0 1-.24-1.4q.075-.74.511-1.386.452-.648 1.31-1.04L28.698 3.245q1.19-.542 2.168-.436.98.105 1.611.707.633.603.753 1.581.135.965-.406 2.169L21.786 31.312q-.405.888-1.069 1.355a2.8 2.8 0 0 1-1.415.527 2.67 2.67 0 0 1-1.4-.225 2.46 2.46 0 0 1-1.085-.919q-.405-.633-.406-1.566l-.015-10.63q0-.212-.211-.212z";
}

if (!customElements.get("mui-illustration-location")) {
  customElements.define("mui-illustration-location", MuiIllustrationLocation);
}
