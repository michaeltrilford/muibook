import { MuiIllustration } from "./illustration";

class MuiIllustrationMap extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M2.743 29.62V10.563q0-.95.397-1.63.396-.681 1.248-1.15l5.94-3.36q.426-.24.795-.397.368-.156.68-.241v24.956l-5.19 2.822q-.75.41-1.502.41-.979 0-1.674-.595-.694-.596-.694-1.758M14.1 28.202V3.757q.34.099.751.312.425.198.936.482l5.97 3.53v24.162a3.2 3.2 0 0 1-.752-.24 10 10 0 0 1-.723-.355zm9.954 3.928V7.202l4.891-2.708q.852-.482 1.73-.482 1.12 0 1.844.581.737.568.737 1.801v18.788q0 .978-.411 1.659-.411.68-1.319 1.177l-6.863 3.857a2 2 0 0 1-.312.141 2 2 0 0 1-.297.114";
}

if (!customElements.get("mui-illustration-map")) {
  customElements.define("mui-illustration-map", MuiIllustrationMap);
}
