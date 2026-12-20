import { MuiIllustration } from "./illustration";

class MuiIllustrationProfile extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M7.032 33.257q-1.521 0-2.391-.702-.87-.703-.87-1.923 0-1.605.987-3.36 1.003-1.773 2.876-3.311t4.498-2.492q2.625-.97 5.868-.97 3.26 0 5.87.97 2.625.953 4.48 2.492 1.873 1.538 2.876 3.31 1.003 1.756 1.003 3.361 0 1.221-.87 1.923-.852.702-2.39.702zM18 17.574a6.2 6.2 0 0 1-3.427-1.004q-1.555-1.003-2.492-2.691-.92-1.689-.92-3.78 0-2.04.937-3.711a7.3 7.3 0 0 1 2.491-2.659A6.24 6.24 0 0 1 18 2.743a6.27 6.27 0 0 1 3.428.986q1.555.97 2.491 2.642.937 1.673.937 3.695 0 2.107-.937 3.813a7.3 7.3 0 0 1-2.474 2.691A6.2 6.2 0 0 1 18 17.574";
}

if (!customElements.get("mui-illustration-profile")) {
  customElements.define("mui-illustration-profile", MuiIllustrationProfile);
}
