import { MuiIllustration } from "./illustration";

class MuiIllustrationPaymentCard extends MuiIllustration {
  protected readonly iconGrid = true;
  protected readonly subjectPath =
    "M9.407 23.874q-.561 0-.905-.332-.344-.344-.344-.879v-2.357q0-.547.344-.879.344-.345.905-.344h3.121q.56 0 .905.344.345.33.344.88v2.356q0 .535-.344.88-.344.33-.905.33zM4.884 15.54v-3.134H31.13v3.134zM7.24 29.276q-2.179 0-3.338-1.16-1.16-1.146-1.16-3.3v-13.62q0-2.166 1.16-3.312 1.159-1.16 3.338-1.16H28.76q2.178 0 3.338 1.16 1.16 1.146 1.16 3.312v13.62q0 2.154-1.16 3.3-1.16 1.16-3.338 1.16zm.356-3.288h20.806q.765 0 1.16-.382.407-.383.407-1.197V11.604q0-.815-.407-1.197-.395-.396-1.16-.396H7.597q-.765 0-1.172.396-.395.381-.395 1.197V24.41q0 .815.395 1.197.408.382 1.172.382";
}

if (!customElements.get("mui-illustration-payment-card")) {
  customElements.define("mui-illustration-payment-card", MuiIllustrationPaymentCard);
}
