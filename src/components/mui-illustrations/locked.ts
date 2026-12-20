import { MuiIllustration } from "./illustration";

class MuiIllustrationLocked extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M10.73 33.257q-1.79 0-2.715-.954-.91-.955-.91-2.894V18.33q0-1.925.91-2.864.925-.955 2.715-.955h14.54q1.791 0 2.7.955.925.939.925 2.863V29.41q0 1.939-.925 2.894-.909.954-2.7.954zm-.686-17.315v-4.817q0-2.67 1.073-4.534 1.088-1.88 2.894-2.864 1.804-.984 3.982-.984 2.192 0 3.997.984 1.804.983 2.878 2.864 1.089 1.864 1.089 4.534v4.817h-3.535V10.93q0-1.507-.596-2.566a4.13 4.13 0 0 0-1.611-1.64 4.4 4.4 0 0 0-2.222-.567q-1.224 0-2.222.567-1 .567-1.596 1.64-.582 1.059-.582 2.566v5.01z";
}

if (!customElements.get("mui-illustration-locked")) {
  customElements.define("mui-illustration-locked", MuiIllustrationLocked);
}
