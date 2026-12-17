export function printProof(root) {
  root.innerHTML = `
    <div class="mast">
      <h2><paperclip-punks-logo></paperclip-punks-logo></h2>
      <div class="print"><span class="stamp">NO. 001</span></div>
    </div>
    <div class="grid">
      <mui-card>
        <div class="inside">
          <div class="tag">01 / The cover</div>
          <h3 aria-live="polite" id="title">Cut, paste, repeat.</h3>
          <mui-input label="Issue title" id="issue" value="Cut, paste, repeat."></mui-input>
          <div class="actions">
            <mui-button variant="primary" id="update">Update cover</mui-button>
            <mui-button variant="secondary" id="reset">Reset</mui-button>
            <mui-button disabled>Sold out</mui-button>
          </div>
        </div>
      </mui-card>
      <mui-card>
        <div class="inside">
          <div class="tag">02 / Press checks</div>
          <mui-alert variant="info">Two inks, one sheet.</mui-alert>
          <mui-alert variant="positive">Artwork approved.</mui-alert>
          <mui-alert variant="warning">Only five copies left.</mui-alert>
          <mui-alert variant="attention">The printer is offline.</mui-alert>
        </div>
      </mui-card>
    </div>
    <footer><span>Paperclip Punks / Blue + White</span><div class="barcode" aria-hidden="true"></div></footer>
  `;
  const issue = root.querySelector("#issue");
  const title = root.querySelector("#title");
  const initial = title.textContent;
  root.querySelector("#update").onclick = () => title.textContent = issue.value.trim() || initial;
  root.querySelector("#reset").onclick = () => issue.value = title.textContent = initial;
}
