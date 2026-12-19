class ChangelogPage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {

    this.shadowRoot.innerHTML = /*html*/ `
      <style>:host { display:block; }</style>
      <story-template 
        title="Changelog"
        description="Keep track of updates, fixes, and new features for your components."
        github="https://github.com/michaeltrilford/muibook/blob/main/public/CHANGELOG.md"
        x-large
      >
        <design-changelog></design-changelog>
      </story-template>
    `;
  }
}

customElements.define("changelog-page", ChangelogPage);
