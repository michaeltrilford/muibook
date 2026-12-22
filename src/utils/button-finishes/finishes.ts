// Keep flat actions on their existing variant, stroke and state rules.
const styled =
  ':host(:is([finish="raised"],[finish="gloss"],[finish="glass"]):not([variant="unstyled"],[has-video],[avatar-only],.mui-reveal-pocketed))';
const glassSelector =
  '[finish="glass"]:not([variant="unstyled"],[has-video],[avatar-only],.mui-reveal-pocketed)';
const glass = `:host(${glassSelector})`;

export const glassRim = /* css */ `
  box-sizing: border-box;
  padding: min(.12em, 2px);
  background:
    radial-gradient(ellipse 55% 45% at var(--glass-reflection) 0%, #ffff, transparent 90%),
    radial-gradient(ellipse 55% 36% at 76% 103%, #fff5, transparent 95%),
    linear-gradient(135deg, #fff9, #fff1 32%, #16112830 58%, #fff6);
  mask: linear-gradient(black 0 0) content-box, linear-gradient(black 0 0);
  mask-composite: exclude;
`;

export const finishStyles = /* css */ `
  ${styled} button:enabled {
    isolation: isolate;
    --face: var(--action-primary-background);
    --ink: var(--action-primary-text-color);
  }
  :host([finish][variant="secondary"]) button:enabled {
    --face: var(--surface-elevated-100);
    --ink: var(--action-secondary-text-color);
  }
  :host([finish][variant="tertiary"]) button:enabled {
    --face: var(--surface-elevated-100);
    --ink: var(--action-tertiary-text-color);
  }
  :host([finish][variant="overlay"]) button:enabled {
    --face: var(--action-overlay-background);
    --ink: var(--action-overlay-text-color);
  }
  :host([finish][variant="attention"]) button:enabled {
    --face: var(--action-attention-background);
    --ink: var(--action-attention-text-color);
  }

  /* Paint behind the label without replacing the button's ring or focus outline. */
  ${styled} button:enabled::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    z-index: -1;
  }
  :host([finish="raised"]) button:enabled::before {
    background: linear-gradient(#fff2, transparent 52%, #0001);
    box-shadow: inset 0 1px 1px #fff8, inset 0 -2px 3px #0002,
      0 3px 0 color-mix(in srgb, var(--face), black 38%), 0 8px 12px -4px #0005;
  }
  :host([finish="raised"]) button:enabled:active::before {
    box-shadow: inset 0 2px 3px #0003, 0 1px 0 color-mix(in srgb, var(--face), black 38%);
  }
  :host([finish="gloss"]) button:enabled::before {
    background:
      radial-gradient(ellipse 36% 6% at 50% 6%, #fffd, transparent),
      radial-gradient(ellipse 73% 70% at 50% -19%, #fffc, #fff3 97%, transparent 100%),
      linear-gradient(transparent 45%, #0002 55%, #fff2 93%, #fff5);
    box-shadow: inset 0 1px 2px #fffc, inset 0 -3px 5px #0003, inset 0 0 0 1px #fff6, 0 4px 9px -2px #0005;
  }
  :host(:is([finish="gloss"],[finish="raised"]):is([variant="secondary"],[variant="tertiary"]):not(.mui-reveal-pocketed)) button:enabled:not(:hover,:focus-visible) {
    background-color: var(--face);
  }

  ${glass} button:enabled {
    color: var(--glass-ink, white);
  }
  ${glass} button:enabled ::slotted(.mui-icon) { fill: var(--glass-ink, white); }
  ${glass} button:enabled::before {
    /* Resolve theme colours in the local cascade for the contrast calculation. */
    color: var(--ink);
    border-color: var(--face);
  }

  /* DOM glass has a continuous contrast-safe tint. Keep specular light in
     a narrow rim so compact actions don't develop a cloudy halo. */
  @media not (forced-colors: active) {
    ${glass} button:enabled:not(.glass-ready) {
      --glass-reflection: 22%;
      background: var(--glass-face, rgb(0 0 0 / .75));
      -webkit-backdrop-filter: blur(2px) saturate(165%);
      backdrop-filter: blur(2px) saturate(165%);
      box-shadow: inset 0 1px 0 #fffd, inset 0 3px 4px -2px #fff8, inset 0 -4px 5px -3px #24204652,
        0 0 0 1px #1410241a, 0 3px 7px -2px #14102447;
    }
    ${glass} button:enabled:not(.glass-ready):is(:hover,:focus-visible) {
      --glass-reflection: 60%;
      box-shadow: inset 0 1px 0 #fffd, inset 0 -1px 0 #0002,
        0 0 0 1px #14102426, 0 4px 8px -3px #1410244d;
    }
    ${glass} button:enabled:not(.glass-ready):active {
      --glass-reflection: 80%;
      box-shadow: inset 0 1px 1px #0003, 0 0 0 1px #14102426;
    }
    :host(${glassSelector}[glass-depth="inset"]) button:enabled:not(.glass-ready) {
      box-shadow: inset 0 2px 5px rgb(0 0 0 / 22%), inset 0 -1px 1px #fffa;
    }
    @supports (mask-composite: exclude) {
      :host(${glassSelector}:not([glass-depth="inset"])) button:enabled:not(.glass-ready)::before {
        ${glassRim}
      }
    }
    ${glass} button:enabled.glass-ready { background: transparent; }
  }
  canvas.lens { position: absolute; pointer-events: none; z-index: -1; }
  button:not(.glass-ready) canvas.lens, button:disabled canvas.lens { display: none; }

  /* Reveal owns only the folded presentation. Never overwrite authored attributes. */
  :host(.mui-reveal-pocketed) {
    --pocket-face: var(--surface-elevated-100);
    --pocket-ink: var(--text-color);
  }
  :host(.mui-reveal-pocketed:nth-child(1 of [slot="content"])) {
    --pocket-face: var(--action-primary-background);
    --pocket-ink: var(--action-primary-text-color);
  }
  :host(.mui-reveal-pocketed) button {
    background: var(--pocket-face) !important;
    color: var(--pocket-ink) !important;
    border-color: transparent !important;
    box-shadow: 0 1px 6px rgb(0 0 0 / .24) !important;
    -webkit-backdrop-filter: none !important;
    backdrop-filter: none !important;
  }
  :host(.mui-reveal-pocketed) button ::slotted(.mui-icon) { fill: var(--pocket-ink) !important; }
  :host(.mui-reveal-pocketed) canvas.lens { display: none; }
  @media (forced-colors: active) {
    ${styled} button:enabled::before, canvas.lens { display: none; }
    ${glass} button:enabled { background: ButtonFace; color: ButtonText; }
  }
`;
