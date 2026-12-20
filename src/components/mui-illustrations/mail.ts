import { MuiIllustration } from "./illustration";

class MuiIllustrationMail extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M17.994 18.905q-.498 0-1.045-.474L4.712 7.531q.96-.523 2.32-.523h21.936q1.36 0 2.32.523l-12.236 10.9q-.536.474-1.058.474M3.034 26.55a6 6 0 0 1-.218-.814 6.3 6.3 0 0 1-.073-1.009V11.274q0-.596.085-1.07.086-.486.219-.79l9.066 8.082zm3.804 2.443q-.668 0-1.215-.134a3.4 3.4 0 0 1-.948-.352l9.333-9.333 1.47 1.3q.62.56 1.228.814.608.255 1.288.255.693 0 1.3-.255.609-.255 1.24-.814l1.458-1.3 9.345 9.333a3.5 3.5 0 0 1-.96.352q-.546.134-1.203.134zm26.128-2.443-9.078-9.053 9.066-8.082q.121.304.206.79.097.474.097 1.07v13.452q0 .56-.085 1.009a5 5 0 0 1-.206.814";
}

if (!customElements.get("mui-illustration-mail")) {
  customElements.define("mui-illustration-mail", MuiIllustrationMail);
}
