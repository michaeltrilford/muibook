import { checkContrast } from "../../../theme/colour.js";

export const contrastGuidance = contrast => contrast === "APCA"
  ? "WCAG AA and experimental APCA (absolute Lc 75 for regular text and 60 for large bold headings). Verify actual font sizes and weights"
  : "WCAG " + contrast;

export function reviewPrompt(draft, theme) {
  const priorities = [];
  for (const [mode, tokens] of Object.entries(theme.modes)) {
    const checks = theme.checks.filter(check => check.mode === mode);
    for (const target of new Set(checks.map(check => check.target))) {
      const weakest = checks.filter(check => check.target === target).sort((a, b) => a.ratio - b.ratio)[0];
      priorities.push(`- ${mode} · --${weakest.token} on --${weakest.background} · ${weakest.ratio.toFixed(3)}:1 (target ${target}:1)`);
    }
    if (theme.apcaChecks) {
      const weakest = theme.apcaChecks.filter(c => c.mode === mode)
        .sort((a, b) => (Math.abs(a.lc) - a.target) - (Math.abs(b.lc) - b.target))[0];
      priorities.push(`- ${mode} · --${weakest.token} on --${weakest.background} · Lc ${weakest.lc.toFixed(2)} (absolute target ${weakest.target})`);
    }
    // The builder checks the inside of alerts. Flag potential outer edges
    // separately since only the rendered site can establish their context.
    for (const role of ["info", "positive", "warning", "attention", "neutral"]) {
      const token = "feedback-" + role + "-border-color";
      const { ratio } = checkContrast({ foreground: tokens[token], background: tokens["surface-elevated-100"] });
      if (ratio < 3) priorities.push(`- ${mode} · --${token} against --surface-elevated-100 · ${ratio.toFixed(3)}:1. Check whether this edge conveys essential information.`);
    }
  }
  return [
    `Review the “${theme.brand}” Muibook theme for contrast in this site's local workspace only. Target ${contrastGuidance(draft.contrast)}.`,
    "Use the project's local preview and browser tools. If the intended site is ambiguous, ask me which one. Keep the review read-only. Do not edit files, deploy, or upload site data.",
    `Temporarily inject the CSS below after Muibook in the browser. Set html data-brand="${theme.id}" and test data-theme="light" and "dark". Restore the original page state afterwards.`,
    "Check representative pages and components actually used here. Measure rendered colours including opacity, shadow DOM, adjacent surfaces, form borders, alert edges, links, hover and keyboard focus. Compare unrounded ratios to the applicable thresholds.",
    "Report the route, component, state, mode, colour pair, measured ratio, target and smallest suggested token change for each issue. Separate confirmed failures from borderline results. State what you could not test.",
    "",
    "Builder measurements to investigate where applicable",
    ...priorities,
    "",
    "Theme CSS",
    "```css", theme.css, "```",
  ].join("\n");
}
