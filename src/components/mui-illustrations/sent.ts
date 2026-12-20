import { MuiIllustration } from "./illustration";

class MuiIllustrationSent extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M20.887 33.25q-1.076 0-1.628-.736-.551-.722-.877-1.826l-2.08-6.722q-.242-.808-.17-1.444.085-.65.608-1.231L31.488 5.156a.42.42 0 0 0 .141-.34.4.4 0 0 0-.127-.311.42.42 0 0 0-.311-.127.42.42 0 0 0-.34.141L14.702 19.295q-.637.566-1.231.623-.594.042-1.444-.227l-6.793-2.094q-1.09-.325-1.798-.864-.693-.552-.693-1.627 0-.906.622-1.529.623-.638 1.586-.99L29.76 3.09q.44-.171.835-.255.411-.085.764-.085.864 0 1.373.51.525.51.524 1.386 0 .34-.1.75a6 6 0 0 1-.254.85l-9.454 24.74q-.396 1.018-1.033 1.641a2.08 2.08 0 0 1-1.529.623";
}

if (!customElements.get("mui-illustration-sent")) {
  customElements.define("mui-illustration-sent", MuiIllustrationSent);
}
