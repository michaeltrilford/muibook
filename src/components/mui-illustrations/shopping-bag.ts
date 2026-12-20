import { MuiIllustration } from "./illustration";

class MuiIllustrationShoppingBag extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M9.675 33.257q-2.457 0-3.764-1.307-1.307-1.293-1.307-3.735V13.388q0-2.442 1.307-3.735 1.307-1.307 3.764-1.307h16.65q2.444 0 3.75 1.307 1.322 1.293 1.322 3.735v14.827q0 2.442-1.279 3.735-1.278 1.307-3.563 1.307zm.402-3.706h16.076q.69 0 1.106-.446.432-.43.431-1.336V13.834q0-.92-.46-1.35-.459-.432-1.321-.432H10.077q-.862 0-1.322.431-.444.432-.445 1.35V27.77q0 .906.445 1.336.46.446 1.322.446M11.543 9.05q0-1.81.833-3.233a6.1 6.1 0 0 1 2.298-2.255q1.452-.82 3.319-.82t3.319.82a6 6 0 0 1 2.298 2.255q.848 1.422.848 3.233l-3.462.014q0-.948-.388-1.68a2.83 2.83 0 0 0-1.049-1.15q-.675-.417-1.566-.417-.876 0-1.552.417-.675.416-1.063 1.15-.373.732-.373 1.68z";
}

if (!customElements.get("mui-illustration-shopping-bag")) {
  customElements.define("mui-illustration-shopping-bag", MuiIllustrationShoppingBag);
}
