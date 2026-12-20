import { figmaFile, figmaPages } from "../../utils/figma.js";
import { templates } from "../../story/compositions/templates.js";
import tokens from "../../images/pages/figma-kit/kit-tokens.webp";
import themes from "../../images/pages/figma-kit/kit-themes.webp";
import components from "../../images/pages/figma-kit/kit-components.webp";
import dashboard from "../../images/pages/figma-kit/kit-dashboard.webp";
import wallet from "../../images/pages/figma-kit/kit-wallet.webp";
import song from "../../images/pages/figma-kit/kit-song.webp";
import muiTube from "../../images/pages/figma-kit/kit-muitube.webp";

const columns = "repeat(auto-fit, minmax(min(100%, max(36rem, 40%)), 1fr))";

const moreCompositions = [
  { slug: "onboarding", title: "Onboarding", figma: figmaPages.onboarding, description: "Try a sign-up form with live validation." },
  { slug: "agent-chat", title: "Agent Chat", figma: figmaPages.agentChat, description: "Follow an agent’s work and steer a conversation." },
  ...templates,
];

const compositions = [
  {
    id: "dashboard",
    figma: figmaPages.dashboard,
    title: "Dashboard",
    image: dashboard,
    alt: "Revenue metrics, activation trends and priority tasks",
    copy: "See how cards bring together revenue charts, interactive legends and priority tasks.",
  },
  {
    id: "wallet",
    figma: figmaPages.wallet,
    title: "Wallet",
    image: wallet,
    alt: "The same transactions in the Mui and Paperclip themes",
    copy: "Compare the Mui and Paperclip themes across the same card, tabs and transaction list.",
  },
  {
    id: "song-page",
    figma: figmaPages.songPage,
    title: "Song Page",
    image: song,
    alt: "Twilight by Mike Trilford with playback controls and release details",
    copy: "The artist, waveform and playback controls share the cover artwork. Release details sit in a row of cards below.",
  },
  {
    id: "muitube",
    figma: figmaPages.muiTube,
    title: "MuiTube",
    image: muiTube,
    alt: "Subscriptions, category filters and the Paperclip video grid",
    copy: "Explore a video library built with a subscription drawer, a chip rail and a responsive grid.",
  },
];

const foundations = [
  {
    id: "brand-design-tokens",
    title: "Design tokens",
    figma: figmaPages.tokens,
    image: tokens,
    alt: "Colour swatches and the spacing scale in the Figma library",
    copy: "Explore the colour, type and spacing values behind Mui components.",
  },
  {
    id: "multi-brand-theme",
    title: "Themes",
    figma: figmaPages.themes,
    image: themes,
    alt: "The same sign-up form in Paperclip, Sensei and JAL themes",
    copy: "Compare the same sign-up form across brands in light and dark mode.",
  },
];

function renderGrid(items, docs = false) {
  return /*html*/ `
    <mui-grid col="${columns}" space="var(--space-600)" aligny="stretch">
      ${items.map(({ id, title, image, alt, copy, figma }) => /*html*/ `
        <mui-card style="overflow: clip;">
          <mui-image crop aspect-ratio="16 / 9" radius="0">
            <img slot="image" src="${image}" alt="${alt}" loading="lazy" />
          </mui-image>
          <mui-card-body>
            <mui-v-stack space="var(--space-600)">
              <mui-v-stack space="var(--space-200)">
                <mui-heading level="3" size="4">${title}</mui-heading>
                <mui-body size="medium">${copy}</mui-body>
              </mui-v-stack>
              <mui-h-stack wrap="wrap" space="var(--space-200)">
                <mui-link href="${figma}" target="_blank" rel="noopener noreferrer" variant="primary" size="small">Open in Figma</mui-link>
                <mui-link href="/${id}" variant="secondary" size="small">${docs ? "Docs" : `View ${title}`}</mui-link>
              </mui-h-stack>
            </mui-v-stack>
          </mui-card-body>
        </mui-card>
      `).join("")}
    </mui-grid>
  `;
}

class FigmaKitPage extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = /*html*/ `
      <story-template
        title="Figma Kit"
        description="Explore design tokens and themes, try Mui components in Figma and compare complete layouts with their Web Component examples."
        figma="${figmaFile}"
        x-large
      >
        <mui-v-stack space="var(--space-800)">
          <mui-v-stack space="var(--space-400)">
            <mui-heading level="2" size="3">Foundations</mui-heading>
            ${renderGrid(foundations, true)}
          </mui-v-stack>
          <mui-v-stack space="var(--space-400)">
            <mui-h-stack alignx="space-between" aligny="center" wrap="wrap" space="var(--space-200)">
              <mui-heading level="2" size="3">Components</mui-heading>
              <mui-link variant="primary" size="small" href="${figmaFile}" target="_blank" rel="noopener noreferrer">Open in Figma</mui-link>
            </mui-h-stack>
            <mui-image aspect-ratio="40 / 13">
              <img slot="image" src="${components}" alt="Mui charts, a smart card, tabs, search, task and transaction rows, and filter chips in Figma" loading="lazy" />
            </mui-image>
          </mui-v-stack>
          <mui-v-stack space="var(--space-400)">
            <mui-heading level="2" size="3">Compositions</mui-heading>
            ${renderGrid(compositions)}
            <mui-card>
              <mui-card-body>
                <mui-slat-group>
                  ${moreCompositions.map(({ slug, title, description, figma }) => `
                    <mui-slat variant="row" col="minmax(0, 1fr) auto" space="var(--space-300)">
                      <mui-v-stack slot="start" space="var(--space-050)" alignx="start">
                        <mui-link href="/${slug}" weight="bold">${title}</mui-link>
                        <mui-body size="small" variant="secondary" wrap="pretty">${description}</mui-body>
                      </mui-v-stack>
                      <mui-link slot="end" href="${figma}" target="_blank" rel="noopener noreferrer" variant="tertiary" size="small" aria-label="Open ${title} in Figma">Figma</mui-link>
                    </mui-slat>
                  `).join("")}
                </mui-slat-group>
              </mui-card-body>
            </mui-card>
          </mui-v-stack>
        </mui-v-stack>
      </story-template>
    `;
  }
}

customElements.define("figma-kit-page", FigmaKitPage);
