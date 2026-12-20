export abstract class MuiIllustration extends HTMLElement {
  protected abstract readonly subjectPath: string;
  protected readonly wide: boolean = false;
  protected readonly iconGrid: boolean = false;

  static get observedAttributes() {
    return ["size", "color", "motion"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null): void {
    if ((name === "size" || name === "color" || name === "motion") && oldValue !== newValue) {
      this.render();
    }
  }

  play(): void {
    if ((this.getAttribute("motion") || "none") === "none") {
      this.setAttribute("motion", "once");
      return;
    }
    this.removeAttribute("paused");
    this.restartAnimation();
  }

  pause(): void {
    this.setAttribute("paused", "");
  }

  restart(): void {
    this.removeAttribute("paused");
    this.restartAnimation();
  }

  private restartAnimation(): void {
    const particles = Array.from(this.shadowRoot?.querySelectorAll<SVGElement>(".particle") || []);
    particles.forEach((particle) => {
      particle.style.animation = "none";
    });
    void this.getBoundingClientRect();
    particles.forEach((particle) => {
      particle.style.removeProperty("animation");
    });
  }

  render(): void {
    const size = (this.getAttribute("size") || "medium") as "x-small" | "small" | "medium" | "large" | "x-large";
    const rawColor = this.getAttribute("color");

    const colorMap: Record<string, string> = {
      default: "var(--illustration-main-color-default)",
      inverted: "var(--illustration-main-color-inverted)",
    };

    const mainColor = (rawColor && colorMap[rawColor]) || rawColor || colorMap.default;
    const shadowColor =
      rawColor === "inverted"
        ? "var(--illustration-shadow-color-inverted)"
        : "var(--illustration-shadow-color-default)";

    const sizeMap: Record<"x-small" | "small" | "medium" | "large" | "x-large", string> = {
      "x-small": "var(--illustration-size-x-small)",
      small: "var(--illustration-size-small)",
      medium: "var(--illustration-size-medium)",
      large: "var(--illustration-size-large)",
      "x-large": "var(--illustration-size-x-large)",
    };

    const spreadParticles = this.wide || this.iconGrid;
    const resolvedSize = sizeMap[size] ?? sizeMap.medium;

    this.classList.add("mui-illustration");

    if (!this.shadowRoot) return;

    this.shadowRoot.innerHTML = /*html*/ `
      <style>
        :host {
          width: ${resolvedSize};
          height: ${resolvedSize};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex: none;
          --illustration-main-color: ${mainColor};
          --illustration-detail-color: color-mix(in srgb, var(--illustration-main-color) 35%, transparent);
          --illustration-atmosphere-color: color-mix(in srgb, var(--illustration-main-color) 14%, transparent);
          --illustration-shadow-color: ${shadowColor};
        }

        svg {
          width: 100%;
          height: 100%;
          display: block;
        }

        .particle {
          transform-box: fill-box;
          transform-origin: center;
        }

        :host([motion="once"]) .particle {
          animation: particle-reveal 700ms cubic-bezier(0.2, 0.8, 0.2, 1) var(--particle-delay, 0ms) both;
        }

        :host([motion="loop"]) .particle {
          animation: particle-float var(--particle-loop-duration, 3200ms) ease-in-out var(--particle-delay, 0ms) infinite alternate;
        }

        :host([paused]) .particle {
          animation-play-state: paused;
        }

        @keyframes particle-reveal {
          from {
            opacity: 0;
            transform: translate(var(--particle-x, 0), var(--particle-y, 3px)) scale(0.7) rotate(var(--particle-rotation, -8deg));
          }
          to {
            opacity: 1;
            transform: translate(0, 0) scale(1) rotate(0deg);
          }
        }

        @keyframes particle-float {
          from {
            opacity: 0.25;
            transform: translate(var(--particle-loop-x, -2px), var(--particle-loop-y, 4px)) rotate(var(--particle-loop-rotation, -7deg));
          }
          to {
            opacity: 1;
            transform: translate(0, 0) rotate(0deg);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .particle {
            animation: none !important;
          }
        }
      </style>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">
        <ellipse cx="48" cy="93" fill="var(--illustration-shadow-color)" rx="25" ry="3"></ellipse>
        <path
          fill="var(--illustration-main-color)"
          fill-rule="${this.wide ? "evenodd" : "nonzero"}"
          transform="${this.iconGrid ? "translate(12 11) scale(2)" : "none"}"
          d="${this.subjectPath}"
        ></path>
        <g class="particles" aria-hidden="true">
          <path
            class="particle"
            style="--particle-delay: 80ms; --particle-loop-duration: 2000ms; --particle-x: -1px; --particle-y: 2px; --particle-rotation: -6deg; --particle-loop-x: -3px; --particle-loop-y: 5px; --particle-loop-rotation: -9deg;"
            fill="var(--illustration-detail-color)"
            d="M84 59a1 1 0 1 0-1 1v1a2 2 0 1 1 0-4 2 2 0 0 1 0 4v-1a1 1 0 0 0 1-1"
          ></path>
          <circle class="particle" style="--particle-delay: 320ms; --particle-loop-duration: 2400ms; --particle-x: 1px; --particle-y: -2px; --particle-loop-x: 2px; --particle-loop-y: -4px;" cx="${spreadParticles ? 12 : 17}" cy="50" r="1" fill="var(--illustration-atmosphere-color)"></circle>
          <path
            class="particle"
            style="--particle-delay: 180ms; --particle-loop-duration: 2200ms; --particle-x: 1px; --particle-y: 2px; --particle-rotation: 5deg; --particle-loop-x: 3px; --particle-loop-y: -3px; --particle-loop-rotation: 8deg;"
            fill="var(--illustration-detail-color)"
            d="M77 85a1 1 0 1 1-2 0 1 1 0 0 1 2 0M34.5 1.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0"
          ></path>
          <path
            class="particle"
            style="--particle-delay: 420ms; --particle-loop-duration: 2600ms; --particle-x: -1px; --particle-y: 2px; --particle-rotation: -7deg; --particle-loop-x: -2px; --particle-loop-y: 5px; --particle-loop-rotation: -9deg;"
            fill="var(--illustration-detail-color)"
            d="M82 13c.207 0 .375.168.375.375v1.25h1.25a.375.375 0 0 1 0 .75h-1.25v1.25a.375.375 0 0 1-.75 0v-1.25h-1.25a.375.375 0 0 1 0-.75h1.25v-1.25c0-.207.168-.375.375-.375"
          ></path>
          <path
            class="particle"
            style="--particle-delay: 240ms; --particle-loop-duration: 2300ms; --particle-x: 1px; --particle-y: -2px; --particle-rotation: 6deg; --particle-loop-x: 2px; --particle-loop-y: -4px; --particle-loop-rotation: 7deg;"
            fill="var(--illustration-detail-color)"
            d="M10.5 75.4c.155 0 .281.126.281.281v.938h.938a.281.281 0 0 1 0 .562h-.938v.938a.281.281 0 0 1-.562 0v-.938H9.28a.281.281 0 1 1 0-.562h.938v-.938c0-.155.126-.28.281-.28"
          ></path>
          <path
            class="particle"
            style="--particle-delay: 0ms; --particle-loop-duration: 2800ms; --particle-x: -1px; --particle-y: -2px; --particle-rotation: -5deg; --particle-loop-x: -3px; --particle-loop-y: -5px; --particle-loop-rotation: -8deg;"
            fill="var(--illustration-detail-color)"
            d="M13.508 20.4c.362 0 .656.294.656.656v2.188h2.188a.656.656 0 0 1 0 1.312h-2.188v2.188a.656.656 0 0 1-1.312 0v-2.188h-2.188a.656.656 0 1 1 0-1.312h2.188v-2.188c0-.362.293-.656.656-.656"
          ></path>
          <path
            class="particle"
            style="--particle-delay: 500ms; --particle-loop-duration: 2500ms; --particle-x: 1px; --particle-y: 2px; --particle-rotation: 7deg; --particle-loop-x: 3px; --particle-loop-y: 4px; --particle-loop-rotation: 9deg;"
            fill="var(--illustration-atmosphere-color)"
            d="M${spreadParticles ? 82.5 : 74.535} 64.6c.156 0 .281.127.281.282v.937h.938a.281.281 0 0 1 0 .563h-.938v.937a.281.281 0 0 1-.562 0v-.937h-.938a.281.281 0 0 1 0-.563h.938v-.937c0-.156.126-.281.281-.281"
          ></path>
        </g>
      </svg>
    `;
  }
}
