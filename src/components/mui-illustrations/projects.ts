import { MuiIllustration } from "./illustration";

class MuiIllustrationProjects extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M25 20h46q7 0 7 7v40q0 7 -7 7h-46q-7 0 -7 -7v-40q0 -7 7 -7Z M28 28h6q3 0 3 3v27q0 3 -3 3h-6q-3 0 -3 -3v-27q0 -3 3 -3Z M45 28h6q3 0 3 3v15q0 3 -3 3h-6q-3 0 -3 -3v-15q0 -3 3 -3Z M62 28h6q3 0 3 3v8q0 3 -3 3h-6q-3 0 -3 -3v-8q0 -3 3 -3Z";
}

if (!customElements.get("mui-illustration-projects")) {
  customElements.define("mui-illustration-projects", MuiIllustrationProjects);
}
