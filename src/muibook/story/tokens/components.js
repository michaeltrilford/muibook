import "../../local-components/story-token-slat/index.js";
import { figmaPages } from "../../utils/figma.js";
class tokensComponents extends HTMLElement {
  constructor() {
    super();
    const shadowRoot = this.attachShadow({ mode: "open" });
    const styles = /*css*/ `
      :host { display: block; }

      .reference {
        padding: var(--space-500) var(--space-500);
        border-top: var(--border-thin);
      }

      @media (min-width: 768px) {
        .reference {
          padding: var(--space-500) var(--space-600);
        }
      }

    `;

    shadowRoot.innerHTML = /*html*/ `
      <style>${styles}</style>

      <story-template
        title="Components"
        description="Component tokens control how each component looks across states. Expand a --colour() expression to inspect the current theme’s resolved value."
        figma="${figmaPages.tokens}"
        github="https://github.com/michaeltrilford/muibook/blob/main/token-build/mui-tokens.css"
      >

          <story-quicklinks
            slot="message"
            heading="Quicklinks"
            limit="10"
            links="addon::Add On|||alert::Alert|||avatar::Avatar|||badge::Badge|||body::Body|||button::Button|||card::Card|||carousel::Carousel|||checkbox::Checkbox|||chip::Chip|||code::Code|||dialog::Dialog|||drawer::Drawer|||dropdown::Dropdown|||heading::Heading|||icon::Icon|||illustration::Illustration|||image::Image|||input::Input|||label::Label|||link-button::Link Button|||link-default::Link Default|||list::List|||media-player::Media Player|||message::Message|||prompt::Prompt|||preview-chip::Preview Chip|||progress::Progress|||radio::Radio|||range-input::Range Input|||skeleton::Skeleton|||slide-frame::Slide Frame|||slat::Slat|||status::Status|||stepper::Stepper|||switch::Switch|||tab::Tab Bar|||table::Table|||video-thumbnail::Video Thumbnail"
          ></story-quicklinks>

          <spec-card
            id="addon"
            title="Add On"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-addon/index.ts"
          >
            <story-token-slat slot="body" token="--addon-background" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="alert" title="Alert" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-alert/index.ts">
            <story-token-slat slot="body" token="--alert-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--alert-padding-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--alert-padding-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--alert-padding-small" variant="size"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Feedback</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="avatar" title="Avatar" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-avatar/index.ts">
            <story-token-slat slot="body" token="--avatar-xx-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-large" variant="size"></story-token-slat>

            <story-token-slat slot="body" token="--avatar-background-neutral" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-positive" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-warning" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-attention" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-purple" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-violet" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-pink" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-magenta" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-red" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-orange" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-amber" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-yellow" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-lime" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-green" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-teal" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-cyan" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-blue" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--avatar-background-indigo" variant="color"></story-token-slat>

            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Categorical</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="badge" title="Badge" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-badge/index.ts">
            <story-token-slat slot="body" token="--badge-radius" variant="radius"></story-token-slat>

            <story-token-slat slot="body" token="--badge-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-font-weight" variant="font-weight"></story-token-slat>

            <story-token-slat slot="body" token="--badge-background-neutral" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-positive" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-warning" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-attention" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-grey" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-purple" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-violet" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-pink" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-magenta" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-red" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-orange" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-amber" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-yellow" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-lime" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-green" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-teal" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-cyan" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-blue" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--badge-background-indigo" variant="color"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Categorical</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="status" title="Status" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-status/index.ts">
            <story-token-slat slot="body" token="--status-positive-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-positive-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-positive-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-info-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-info-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-info-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-warning-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-warning-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-warning-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-attention-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-attention-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-attention-text-color" variant="text-color"></story-token-slat>

            <story-token-slat slot="body" token="--status-grey-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-grey-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-grey-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-purple-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-purple-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-purple-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-violet-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-violet-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-violet-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-pink-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-pink-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-pink-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-magenta-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-magenta-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-magenta-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-red-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-red-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-red-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-orange-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-orange-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-orange-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-amber-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-amber-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-amber-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-yellow-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-yellow-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-yellow-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-lime-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-lime-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-lime-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-green-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-green-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-green-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-teal-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-teal-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-teal-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-cyan-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-cyan-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-cyan-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-blue-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-blue-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-blue-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-indigo-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--status-indigo-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--status-indigo-text-color" variant="text-color"></story-token-slat>

            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Feedback</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Categorical</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="body" title="Body" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-card/body/index.ts">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="button" title="Button" description="Button uses the 'Action' tokens to define the visual behavior of call-to-action button elements." github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-button/index.ts">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Action</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="card" title="Card" github="https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-card">
            <story-token-slat slot="body" token="--card-radius" variant="radius"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="carousel"
            title="Carousel"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-carousel"
          >
            <story-token-slat slot="body" token="--carousel-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--carousel-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--carousel-tab-position" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--carousel-tab-offset" variant="size"></story-token-slat>
          </spec-card>

          <spec-card
            id="checkbox"
            title="Checkbox"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-checkbox/index.ts"
          >
            <story-token-slat slot="body" token="--checkbox-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-background-checked" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-background-disabled" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-background-checked-disabled" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-icon-color-checked" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--checkbox-icon-color-checked-disabled" variant="color"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Form</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="chip"
            title="Chip"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-chip/index.ts"
          >
            <story-token-slat slot="body" token="--chip-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--chip-radius-x-small" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--chip-radius-small" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--chip-radius-medium" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--chip-radius-large" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--chip-height-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-height-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-height-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-height-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-padding-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-padding-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-padding-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-padding-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-gap-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-gap-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-gap-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-gap-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--chip-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-background-focus" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-background-active" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-border-color-hover" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-border-color-focus" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-border-color-active" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-text-color-active" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-text-color-disabled" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-icon-fill" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-filter" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-background-focus" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-background-active" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-border-color-hover" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-border-color-focus" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-ghost-border-color-active" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-dismiss-action-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-dismiss-action-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-dismiss-action-background-disabled" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--chip-dismiss-action-filter" variant="shadow"></story-token-slat>
          </spec-card>

          <spec-card id="code" title="Code" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-code/index.ts">
            <story-token-slat slot="body" token="--code-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--code-background-surface" variant="color"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="dialog"
            title="Dialog"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-dialog/index.ts"
          >
            <story-token-slat slot="body" token="--dialog-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--dialog-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--dialog-border" variant="border"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Border</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="drawer"
            title="Drawer"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-drawer/index.ts"
          >
            <story-token-slat slot="body" token="--drawer-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--drawer-resize-rail-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--drawer-resize-rail-inner-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--drawer-resize-rail-threshold-indicator" variant="color"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Border</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="dropdown"
            title="Dropdown"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-dropdown/index.ts"
          >
            <story-token-slat slot="body" token="--menu-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--menu-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--dropdown-button-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--menu-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--menu-shadow-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--dropdown-offset" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--menu-min-width" variant="size"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="heading" title="Heading" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-heading/index.ts">
            <story-token-slat slot="body" token="--heading-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-weight" variant="font-weight"></story-token-slat>

            <story-token-slat slot="body" token="--heading-font-size-100" variant="text-size" line-height="--heading-line-height-100" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-size-200" variant="text-size" line-height="--heading-line-height-200" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-size-300" variant="text-size" line-height="--heading-line-height-300" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-size-400" variant="text-size" line-height="--heading-line-height-400" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-size-500" variant="text-size" line-height="--heading-line-height-500" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-font-size-600" variant="text-size" line-height="--heading-line-height-600" font-weight="--heading-font-weight"></story-token-slat>

            <story-token-slat slot="body" token="--heading-line-height-100" variant="line-height" font-size="--heading-font-size-100" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-line-height-200" variant="line-height" font-size="--heading-font-size-200" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-line-height-300" variant="line-height" font-size="--heading-font-size-300" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-line-height-400" variant="line-height" font-size="--heading-font-size-400" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-line-height-500" variant="line-height" font-size="--heading-font-size-500" font-weight="--heading-font-weight"></story-token-slat>
            <story-token-slat slot="body" token="--heading-line-height-600" variant="line-height" font-size="--heading-font-size-600" font-weight="--heading-font-weight"></story-token-slat>
          </spec-card>

          <spec-card id="icon" title="Icon" github="https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-icons">
            <story-token-slat slot="body" token="--icon-color-default" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--icon-color-inverted" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="illustration" title="Illustration" github="https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-illustrations">
            <story-token-slat slot="body" token="--illustration-main-color-default" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-main-color-inverted" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-shadow-color-default" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-shadow-color-inverted" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-size-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-size-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-size-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-size-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--illustration-size-x-large" variant="size"></story-token-slat>
          </spec-card>

          <spec-card id="image" title="Image" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-image/index.ts">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Surface</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="input"
            title="Input"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-input/index.ts"
          >
            <story-token-slat slot="body" token="--input-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--input-background-disabled" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="label" title="Label" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-input/index.ts">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="link-button" title="Link Button" description="Link button uses the 'Action' tokens to define the visual behavior of call-to-action button elements." github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-link/index.ts">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Action</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="link-default" title="Link Default" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-link/index.ts">
            <story-token-slat slot="body" token="--link-text-color-default" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--link-text-color-default-hover" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--link-text-color-default-focus" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--link-text-color-default-disabled" variant="text-color"></story-token-slat>
          </spec-card>

          <spec-card id="list" title="List" github="https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-list">
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="message" title="Message" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-message/index.ts">
            <story-token-slat slot="body" token="--message-radius" variant="radius"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Feedback</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card id="media-player" title="Media Player" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-media-player/index.ts">
            <story-token-slat slot="body" token="--media-player-seek-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-seek-time-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-seek-time-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-range-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-range-thumb-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-range-track-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-range-preview-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-control-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-control-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-center-action-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-center-action-overlay-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-center-action-overlay-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-controls-peek-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-controls-peek-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-audio-controls-peek-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-audio-controls-peek-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-frame-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-video-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-artwork-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-thumbnail-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-thumbnail-border" variant="border"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-thumbnail-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-meta-icon-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-range-thumb-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-meta-text-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-surface-overlay-start" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-surface-overlay-end" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-control-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-range-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-range-thumb-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-range-track-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-range-thumb-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-control-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-overlay-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-dark-overlay-controls-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-mirror-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-active-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-active-mirror-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-current-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--media-player-waveform-current-mirror-color" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="video-thumbnail" title="Video Thumbnail" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-video-thumbnail/index.ts">
            <story-token-slat slot="body" token="--video-thumbnail-aspect-ratio" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-border" variant="border"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-border-hover" variant="border"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-box-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-box-shadow-hover" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-image-filter" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-image-filter-hover" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-overlay-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-overlay-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-opacity" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-play-opacity-hover" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-card-hover-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-card-hover-edge-width" variant="border"></story-token-slat>
            <story-token-slat slot="body" token="--video-thumbnail-card-hover-edge-color-token" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="prompt" title="Prompt" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-prompt/index.ts">
            <story-token-slat slot="body" token="--prompt-border-color-hover" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-border-color-focus" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-border-color-hover-primary" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-border-color-hover-secondary" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-ring-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-glow-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-border-pulse-start" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-border-pulse-end" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-border-pulse-speed" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-ring-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-glow-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-ring-gap-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-ring-shadow-color" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-surface-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-spectrum-start" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-spectrum-mid" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-spectrum-end" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-color-top-start" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-color-top-mid" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-color-top-end" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-color-top-accent" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-accent-primary" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-accent-secondary" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-hover-sweep-speed" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-pulse-speed" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-after-opacity" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-after-opacity-min" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-after-opacity-max" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-focus-after-pulse-speed" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-surface-filter" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-placeholder-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-placeholder-color-hover" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--prompt-placeholder-color-focus" variant="text-color"></story-token-slat>
          </spec-card>

          <spec-card id="preview-chip" title="Preview Chip" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-preview-chip/index.ts">
            <story-token-slat slot="body" token="--preview-chip-accent" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-code-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-dismiss-secondary-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-dismiss-secondary-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-dismiss-secondary-border" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-dismiss-secondary-border-hover" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-top-shade-height" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-top-shade-start" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-top-shade-end" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-top-shade-start-overlay" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-top-shade-end-overlay" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-accent-mix-100" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-accent-mix-200" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-accent-mix-300" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-accent-mix-400" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--preview-chip-accent-mix-500" variant="size"></story-token-slat>
          </spec-card>

          <spec-card
            id="progress"
            title="Progress"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-progress/index.ts"
          >
            <story-token-slat slot="body" token="--progress-bar-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-bar-background-positive" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-bar-background-warning" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-bar-background-attention" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-syncing-bar-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-track-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-loading-bar-100" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-loading-bar-200" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--progress-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--progress-syncing-width" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--progress-pending-stripe-size" variant="size"></story-token-slat>
          </spec-card>

          <spec-card
            id="radio"
            title="Radio"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-radio/index.ts"
          >
            <story-token-slat slot="body" token="--radio-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--radio-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-background-disabled" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-border-color-hover" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-border-color-checked" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-border-color-disabled" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-dot-color-checked" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--radio-dot-color-checked-disabled" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="range-input" title="Range Input" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-range-input/index.ts">
            <story-token-slat slot="body" token="--range-input-accent-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-track-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-track-height" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-track-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-thumb-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-thumb-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-bubble-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--range-input-bubble-border-color" variant="border-color"></story-token-slat>
          </spec-card>

          <spec-card id="skeleton" title="Skeleton" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-skeleton/index.ts">
            <story-token-slat slot="body" token="--skeleton-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-highlight" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-animation-speed" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-shimmer-opacity" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-pulse-min-opacity" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-pulse-max-opacity" variant="opacity"></story-token-slat>
            <story-token-slat slot="body" token="--skeleton-gap" variant="size"></story-token-slat>
          </spec-card>

          <spec-card id="slide-frame" title="Slide Frame" github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-slide-frame/index.ts">
            <story-token-slat slot="body" token="--slide-frame-padding-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-padding-medium" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-padding-large" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-gap" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--slide-frame-background-present" variant="color"></story-token-slat>
          </spec-card>

          <spec-card
            id="slat"
            title="Slat"
            description="These tokens are exposed so consumers can tailor background color states to fit their brand."
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-slat/index.ts"
          >
            <story-token-slat slot="body" token="--slat-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-card-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-card-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--slat-avatar-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-avatar-background-hover" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-card-avatar-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--slat-card-avatar-background-hover" variant="color"></story-token-slat>
          </spec-card>

          <spec-card
            id="stepper"
            title="Stepper"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-stepper/index.ts"
          >
            <story-token-slat slot="body" token="--stepper-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-background-active" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-background-inactive" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-text-color-active" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-icon-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-dot-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-dot-size-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-dot-size-x-small" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-success-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-warning-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-error-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-disabled-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--stepper-disabled-opacity" variant="opacity"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Text</mui-link> tokens</mui-body>
          </spec-card>

          <spec-card
            id="switch"
            title="Switch"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-switch/index.ts"
            description="The width and height is determined by the switch offset and thumb size."
          >
            <story-token-slat slot="body" token="--switch-track-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--switch-track-background-checked" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--switch-thumb-bg" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--switch-icon" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--switch-offset" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--switch-thumb-size" variant="size"></story-token-slat>
          </spec-card>

          <spec-card
            id="tab"
            title="Tab Bar"
            github="https://github.com/michaeltrilford/muibook/blob/main/src/components/mui-tabs"
          >
            <story-token-slat slot="body" token="--tab-border-color" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-border-color-surface" variant="border-color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-background" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-background-surface" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-background-active" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-background-active-surface" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-icon" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-icon-active" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-text-color" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-text-color-active" variant="text-color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-shadow-active-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-shadow-active" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--tabs-ghost-box-shadow" variant="shadow"></story-token-slat>
            <story-token-slat slot="body" token="--tab-radius" variant="radius"></story-token-slat>
            <story-token-slat slot="body" token="--tab-padding" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-before-slot-padding" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-after-slot-padding" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-edge-padding-extra" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-gap" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-dot-size" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-dot-gap" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--tab-dot-color" variant="color"></story-token-slat>
            <story-token-slat slot="body" token="--tab-dot-color-active" variant="color"></story-token-slat>
          </spec-card>

          <spec-card id="table" title="Table" github="https://github.com/michaeltrilford/muibook/tree/main/src/components/mui-table" description="Tokens used for table action column sizing across row sizes.">
            <story-token-slat slot="body" token="--row-action-xxs" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--row-action-xs" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--row-action-s" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--row-action-m" variant="size"></story-token-slat>
            <story-token-slat slot="body" token="--row-action-l" variant="size"></story-token-slat>
            <mui-body size="x-small" class="reference" slot="body">Refer to <mui-link size="x-small" href="/semantic-design-tokens">Border</mui-link> tokens</mui-body>
          </spec-card>

      </story-template>
    `;

    // Spec Card - Minimal scroll-to handler
    // The common href with hash could not be used because of the hash navigation
    // Usage: <mui-link data-scroll-link="surface">Text</mui-link>
    shadowRoot.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-scroll-link]");
      if (!trigger) return;

      event.preventDefault();

      const targetId = trigger.getAttribute("data-scroll-link");
      if (!targetId) return;

      const targetEl = shadowRoot.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });

    shadowRoot.addEventListener("story-quicklink-select", (event) => {
      const targetId = event.detail?.targetId;
      if (!targetId) return;

      const targetEl = shadowRoot.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

customElements.define("tokens-components", tokensComponents);
