import { MuiIllustration } from "./illustration";

class MuiIllustrationFlag extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M5.891 33.257q-.757 0-1.302-.545a1.75 1.75 0 0 1-.53-1.286V6.346q0-1.03.455-1.65.468-.62 1.301-1.015a13 13 0 0 1 1.363-.514 9 9 0 0 1 1.513-.318 15 15 0 0 1 1.922-.106q2.014 0 3.83.424 1.816.408 3.572.968a54 54 0 0 0 3.542.97q1.786.423 3.723.423 1.635 0 2.68-.242 1.059-.258 1.83-.258.955 0 1.545.59.605.591.605 1.545v14.636q0 1.075-.439 1.832-.423.757-1.286 1.15a10 10 0 0 1-1.287.5q-.681.196-1.544.317-.862.105-1.998.106a16.5 16.5 0 0 1-3.799-.424 51 51 0 0 1-3.542-.968 49 49 0 0 0-3.526-.969 16.4 16.4 0 0 0-3.8-.424q-1.105 0-1.876.182-.772.181-1.12.272v8.053q0 .771-.545 1.301-.53.53-1.287.53";
}

if (!customElements.get("mui-illustration-flag")) {
  customElements.define("mui-illustration-flag", MuiIllustrationFlag);
}
