export function printProof(root) {
  root.innerHTML = `
    <mui-h-stack class="mast" aligny="center" space="5%">
      <paperclip-punks-logo></paperclip-punks-logo>
      <div class="print"><span class="stamp">NO. 001</span></div>
    </mui-h-stack>
    <mui-grid class="grid" col="var(--proof-columns)" space="var(--space-500)">
      <mui-card>
        <mui-card-body>
          <mui-v-stack space="var(--space-400)">
            <mui-body weight="bold" size="small" class="tag">01 / The cover</mui-body>
            <mui-heading level="3" size="3" aria-live="polite" id="title">Cut, paste, repeat.</mui-heading>
            <mui-input label="Issue title" id="issue" value="Cut, paste, repeat."></mui-input>
            <mui-h-stack aligny="center" space="var(--space-300)" wrap>
              <mui-button variant="primary" id="update">Update cover</mui-button>
              <mui-button variant="secondary" id="reset">Reset</mui-button>
              <mui-button disabled>Sold out</mui-button>
            </mui-h-stack>
          </mui-v-stack>
        </mui-card-body>
      </mui-card>
      <mui-card>
        <mui-card-body>
          <mui-v-stack space="var(--space-400)">
            <mui-body weight="bold" size="small" class="tag">02 / Press checks</mui-body>
            <mui-alert variant="info">Two inks, one sheet.</mui-alert>
            <mui-alert variant="positive">Artwork approved.</mui-alert>
            <mui-alert variant="warning">Only five copies left.</mui-alert>
            <mui-alert variant="attention">The printer is offline.</mui-alert>
          </mui-v-stack>
        </mui-card-body>
      </mui-card>
    </mui-grid>
    <mui-h-stack class="proof-footer" alignx="space-between" aligny="center" space="var(--space-400)"><mui-body size="small" weight="bold">Paperclip Punks / Blue + White</mui-body><div class="barcode" aria-hidden="true"></div></mui-h-stack>
  `;
  const issue = root.querySelector("#issue");
  const title = root.querySelector("#title");
  const initial = title.textContent;
  root.querySelector("#update").onclick = () => title.textContent = issue.value.trim() || initial;
  root.querySelector("#reset").onclick = () => issue.value = title.textContent = initial;
}
