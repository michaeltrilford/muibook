import { MuiIllustration } from "./illustration";

class MuiIllustrationTrophy extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M29 17H67V32Q67 52 51 57V67H60Q66 67 66 75H30Q30 67 36 67H45V57Q29 52 29 32Z M48 23q1.8 10.2 12 12q-10.2 1.8 -12 12q-1.8 -10.2 -12 -12q10.2 -1.8 12 -12Z M26 22H15Q15 47 30 49L28 43Q21 39 21 27H26ZM70 22H81Q81 47 66 49L68 43Q75 39 75 27H70Z";
}

if (!customElements.get("mui-illustration-trophy")) {
  customElements.define("mui-illustration-trophy", MuiIllustrationTrophy);
}
