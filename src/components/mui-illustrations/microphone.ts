import { MuiIllustration } from "./illustration";

class MuiIllustrationMicrophone extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M22.07 4.952c2.503-2.573 6.2-2.882 8.984-.127 2.77 2.784 2.446 6.496-.126 8.984zm-3.74 28.16c-1.04 0-1.87-.8-1.87-1.84v-6.285l-6.13 5.708c-.702.646-1.476.646-2.474-.113l-2.503 2.039c-.492.393-1.124.337-1.56-.113l-.422-.407c-.422-.436-.506-1.069-.126-1.533l2.038-2.545c-.745-.998-.773-1.785-.112-2.488l12.99-13.89c-.084-1.744.647-3.46 2.067-4.851l8.844 8.857c-1.364 1.42-3.107 2.151-4.823 2.08l-3.992 3.713-.07 9.827a1.84 1.84 0 0 1-1.857 1.842M7.758 26.928l1.209 1.195 11.964-11.6a8 8 0 0 1-.843-.744 6.5 6.5 0 0 1-.717-.844z";
}

if (!customElements.get("mui-illustration-microphone")) {
  customElements.define("mui-illustration-microphone", MuiIllustrationMicrophone);
}
