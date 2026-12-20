import { MuiIllustration } from "./illustration";

class MuiIllustrationReminder extends MuiIllustration {
  protected readonly wide = true;
  protected readonly subjectPath =
    "M18 63Q26 56 26 42Q26 26 40 24V20Q44 13 48 20V24Q55 25 60 32Q42 32 39 49Q37 60 44 67H22Q17 67 18 63ZM34 71H48Q42 82 34 71Z M43 53a18 18 0 1 0 36 0a18 18 0 1 0 -36 0Z M59 41H63V51L71 55L69 59L59 54Z";
}

if (!customElements.get("mui-illustration-reminder")) {
  customElements.define("mui-illustration-reminder", MuiIllustrationReminder);
}
