import { MuiIllustration } from "./illustration";

class MuiIllustrationIdea extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M36 60Q36 55 31 50C9 25 48 0 66 24Q78 38 65 51Q60 56 60 60Z M46 55V44L37 35L40 32L48 40L56 32L59 35L50 44V55Z M38 64h20q2 0 2 2v1q0 2 -2 2h-20q-2 0 -2 -2v-1q0 -2 2 -2Z M40 73H56Q48 85 40 73Z";
}

if (!customElements.get("mui-illustration-idea")) {
  customElements.define("mui-illustration-idea", MuiIllustrationIdea);
}
