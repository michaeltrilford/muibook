import { MuiIllustration } from "./illustration";

class MuiIllustrationStar extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M8.596 32.259a1.72 1.72 0 0 1-.675-1.113q-.12-.69.185-1.577l2.637-7.845-6.732-4.837q-.768-.543-1.086-1.166a1.62 1.62 0 0 1-.08-1.312q.225-.662.835-.98.623-.318 1.55-.318h8.27l2.517-7.832q.291-.915.782-1.391.504-.49 1.206-.49.703 0 1.192.49.504.477.795 1.391l2.505 7.832h8.269q.94 0 1.55.318.623.318.848.994.226.675-.093 1.298-.304.624-1.073 1.166l-6.745 4.837 2.65 7.845q.305.888.186 1.577-.12.688-.69 1.113-.57.436-1.258.318-.69-.106-1.458-.663l-6.678-4.916-6.692 4.916q-.756.556-1.458.663-.69.12-1.259-.318";
}

if (!customElements.get("mui-illustration-star")) {
  customElements.define("mui-illustration-star", MuiIllustrationStar);
}
