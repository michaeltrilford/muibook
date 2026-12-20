import { MuiIllustration } from "./illustration";

class MuiIllustrationCloud extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M9.26 28.216q-1.928 0-3.393-.781a5.84 5.84 0 0 1-2.294-2.148q-.83-1.367-.83-3.137 0-1.342.525-2.49a5.84 5.84 0 0 1 1.489-1.99 6.3 6.3 0 0 1 2.282-1.257 9.8 9.8 0 0 1 1.05-3.454 9.8 9.8 0 0 1 2.148-2.734 9.6 9.6 0 0 1 2.954-1.794 9.5 9.5 0 0 1 3.503-.647q2.892 0 5.09 1.342 2.209 1.344 3.478 3.82 1.721 0 3.174.575a7.5 7.5 0 0 1 2.538 1.623 7.3 7.3 0 0 1 1.685 2.429q.598 1.39.598 3.027 0 1.6-.598 2.99a7.3 7.3 0 0 1-1.648 2.43 7.9 7.9 0 0 1-2.478 1.61q-1.403.586-3.051.586z";
}

if (!customElements.get("mui-illustration-cloud")) {
  customElements.define("mui-illustration-cloud", MuiIllustrationCloud);
}
