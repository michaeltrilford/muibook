import { MuiIllustration } from "./illustration";

class MuiIllustrationWarning extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M7.422 30.402C4.796 30.402 3 28.329 3 25.98c0-.747.193-1.493.58-2.198l10.6-18.544a4.38 4.38 0 0 1 3.827-2.21c1.492 0 2.943.718 3.8 2.21l10.613 18.53c.4.705.58 1.465.58 2.212 0 2.349-1.796 4.422-4.408 4.422zm10.599-10.24c1.091 0 1.74-.594 1.796-1.727l.249-5.127c.069-1.202-.788-2.017-2.06-2.017-1.27 0-2.127.801-2.058 2.003l.249 5.168c.069 1.106.718 1.7 1.824 1.7m0 5.196c1.243 0 2.155-.719 2.155-1.893 0-1.161-.912-1.893-2.155-1.893-1.244 0-2.17.718-2.17 1.893 0 1.174.94 1.893 2.17 1.893";
}

if (!customElements.get("mui-illustration-warning")) {
  customElements.define("mui-illustration-warning", MuiIllustrationWarning);
}
