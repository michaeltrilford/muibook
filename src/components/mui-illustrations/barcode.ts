import { MuiIllustration } from "./illustration";

class MuiIllustrationBarcode extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M2.743 30.07V5.93H5.31v24.14zm5.045 0V5.93h1.467v24.14zm3.913 0V5.93h4.19v24.14zm5.718 0V5.93h2.66v24.14zm4.25 0V5.93h4.158v24.14zm5.427 0V5.93h3.256v24.14zm4.067 0V5.93h2.094v24.14z";
}

if (!customElements.get("mui-illustration-barcode")) {
  customElements.define("mui-illustration-barcode", MuiIllustrationBarcode);
}
