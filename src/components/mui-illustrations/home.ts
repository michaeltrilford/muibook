import { MuiIllustration } from "./illustration";

class MuiIllustrationHome extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M14.718 28.34h6.564v-6.697q0-.433-.264-.685-.253-.265-.686-.265H15.68q-.432 0-.697.265-.264.252-.264.685zm-7.84 0v-8.585l10.34-8.668q.782-.662 1.551 0l10.328 8.668v8.585q0 1.359-.854 2.152-.84.805-2.284.805h-15.93q-1.455 0-2.309-.805-.84-.795-.841-2.152m-2.56-9.57q-.721 0-1.155-.421a1.48 1.48 0 0 1-.42-1.07q0-.722.625-1.239L15.896 5.52q.961-.817 2.104-.817 1.142 0 2.104.817l12.528 10.52q.625.517.625 1.239 0 .636-.433 1.07-.42.42-1.142.42-.335 0-.65-.144a3 3 0 0 1-.588-.384L18.66 8.37q-.312-.277-.661-.277t-.661.277L5.556 18.24q-.276.23-.59.385a1.5 1.5 0 0 1-.648.145m20.968-8.02V8.117q0-.42.252-.673a.94.94 0 0 1 .674-.253h2.224q.42 0 .661.253.252.252.252.673v6.036z";
}

if (!customElements.get("mui-illustration-home")) {
  customElements.define("mui-illustration-home", MuiIllustrationHome);
}
