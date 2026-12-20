import { MuiIllustration } from "./illustration";

class MuiIllustrationPending extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M11.148 20.21h6.845q.592 0 .996-.405t.404-.996V9.826q0-.577-.404-.982a1.35 1.35 0 0 0-.996-.404q-.592 0-.997.404-.405.405-.404.982v7.582h-5.444q-.592 0-.997.404-.404.405-.404.997t.404.996.997.404m6.845 13.04q-3.15 0-5.921-1.199a15.4 15.4 0 0 1-4.853-3.278 15.6 15.6 0 0 1-3.292-4.852Q2.743 21.148 2.743 18q0-3.162 1.184-5.92 1.198-2.774 3.292-4.868a15.4 15.4 0 0 1 4.853-3.278q2.773-1.184 5.92-1.184 3.164 0 5.921 1.184a15.33 15.33 0 0 1 8.145 8.145q1.2 2.759 1.199 5.921 0 3.148-1.199 5.92a15.37 15.37 0 0 1-8.145 8.131q-2.758 1.2-5.92 1.199";
}

if (!customElements.get("mui-illustration-pending")) {
  customElements.define("mui-illustration-pending", MuiIllustrationPending);
}
