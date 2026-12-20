import { MuiIllustration } from "./illustration";

class MuiIllustrationMovie extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M3.217 13.815c-.728-2.73.416-4.693 3.145-5.434l19.083-5.122c2.652-.715 4.693.312 5.382 2.912l.624 2.275c.377 1.443-.273 2.587-1.703 2.95l-5.798 1.56h6.63c1.508 0 2.418.924 2.418 2.406v13.155c0 2.834-1.612 4.445-4.459 4.445H8.806c-2.847 0-4.445-1.612-4.445-4.445V18zM22 11.202l2.976-.793.82-3.588c-.274.065-.534.13-.807.208l-2.158.598zm-6.773 1.82 3.055-.82.845-3.587-3.068.819zm-6.669 1.78 2.977-.78.82-3.613-2.965.819zm.676 5.551h3.081l1.95-3.419h-.624l-2.483.04zm6.929 0h3.159l1.95-3.419H18.1zm7.006 0h3.068l1.95-3.419h-3.08zM8.013 28.01c0 .897.442 1.274 1.287 1.274h18.745c.845 0 1.274-.377 1.274-1.274V23.16H8.013z";
}

if (!customElements.get("mui-illustration-movie")) {
  customElements.define("mui-illustration-movie", MuiIllustrationMovie);
}
