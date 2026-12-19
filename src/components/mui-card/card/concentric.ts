// Only a single, uninterrupted Card > Body > Card stack has a shared set of corners.
// Keep measurements inside the opted-in stack and out of exported light DOM.
export function connectConcentric(root: HTMLElement) {
  // Only enclosing layers get this rule. Use the body's responsive side inset
  // on both axes, leaving the leaf and ordinary large cards untouched.
  const equalInsets = `::slotted(mui-card-body[size="large"][inner-space]) {
    padding-block: var(--card-layout-inline-space);
  }`;
  const layers: { card: HTMLElement; body: HTMLElement; style: HTMLStyleElement }[] = [];
  let leaf = root;
  const probe = document.createElement("span");
  // A radius-only theme change doesn't resize the card. Observe the token as a length.
  probe.style.cssText =
    "position:fixed;inset:0 auto auto 0;visibility:hidden;pointer-events:none;width:var(--card-radius);height:1px";
  probe.setAttribute("aria-hidden", "true");

  function measure() {
    // Computed CSS lengths stay in layout pixels even inside a zoomed canvas.
    const radius = parseFloat(getComputedStyle(probe).width);
    // CSS reduces overlapping corners to fit the shortest edge.
    const base = Math.min(radius, leaf.offsetWidth / 2, leaf.offsetHeight / 2);
    let x = base;
    let y = base;
    const rules = layers.map(({ card, body }) => {
      const border = getComputedStyle(card);
      const padding = getComputedStyle(body);
      const inner = `::slotted(mui-card-body[size="none"]) { border-radius: ${x}px / ${y}px; }`;
      if (base > 0) {
        x += parseFloat(border.borderLeftWidth) + parseFloat(padding.paddingLeft);
        y += parseFloat(border.borderTopWidth) + parseFloat(padding.paddingTop);
      }
      return `${equalInsets} :host { border-radius: ${x}px / ${y}px; } ${inner}`;
    });
    // Write only after reading every layer, to avoid repeated layout work.
    rules.forEach((rule, i) => {
      const { style } = layers[i];
      if (style.textContent !== rule) style.textContent = rule;
    });
  }

  const resize = new ResizeObserver(measure);
  function clear() {
    resize.disconnect();
    probe.remove();
    for (const layer of layers) layer.style.remove();
    layers.length = 0;
  }

  function sync() {
    clear();
    let card = root;
    while (card.shadowRoot) {
      const body = card.querySelector<HTMLElement>(":scope > mui-card-body:only-child");
      const child = body?.querySelector<HTMLElement>(":scope > mui-card:only-child");
      if (!body || !child || child.hasAttribute("concentric")) break;
      const style = document.createElement("style");
      style.textContent = equalInsets;
      card.shadowRoot.append(style);
      layers.push({ card, body, style });
      resize.observe(card);
      resize.observe(body);
      card = child;
    }
    if (!layers.length || !card.shadowRoot) return;
    layers.reverse();
    leaf = card;
    resize.observe(leaf, { box: "border-box" });
    card.shadowRoot.append(probe);
    resize.observe(probe);
    measure();
  }

  const changes = new MutationObserver((records) => {
    if (
      records.some(
        (record) =>
          record.type === "attributes" ||
          (record.target instanceof Element &&
            record.target.matches("mui-card, mui-card-body") &&
            [...record.addedNodes, ...record.removedNodes].some((node) => node instanceof Element)),
      )
    )
      sync();
  });
  changes.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ["concentric"] });
  // Child custom elements finish connecting after their parent.
  let active = true;
  queueMicrotask(() => {
    if (active) sync();
  });
  return () => {
    active = false;
    changes.disconnect();
    clear();
  };
}
