// These attributes are handled by CSS. Changing them keeps the slots and selection intact.
export abstract class MuiTypography extends HTMLElement {
  get trim() { return this.getAttribute("trim"); }
  set trim(value: string | null) {
    if (value) this.setAttribute("trim", value);
    else this.removeAttribute("trim");
  }

  get wrap() { return this.getAttribute("wrap"); }
  set wrap(value: string | null) {
    if (value) this.setAttribute("wrap", value);
    else this.removeAttribute("wrap");
  }

  get tabular() { return this.hasAttribute("tabular"); }
  set tabular(value: boolean) { this.toggleAttribute("tabular", value); }
}

export const typographyStyles = /*css*/ `
  :host([tabular]) .content { font-variant-numeric: tabular-nums; }
  :host([wrap="balance"]:not([truncate])) { text-wrap-style: balance; }
  :host([wrap="pretty"]:not([truncate])) { text-wrap-style: pretty; }

  /* Trim only the text block. Overflow masks need the full line box for accents and descenders. */
  @supports (text-box: trim-both cap alphabetic) {
    :host(:is([trim="start"], [trim="end"], [trim="both"]):not([truncate], [clamp])) .content {
      display: block;
      text-box-edge: cap alphabetic;
    }
    :host([trim="start"]:not([truncate], [clamp])) .content { text-box-trim: trim-start; }
    :host([trim="end"]:not([truncate], [clamp])) .content { text-box-trim: trim-end; }
    :host([trim="both"]:not([truncate], [clamp])) .content { text-box-trim: trim-both; }
  }
`;
