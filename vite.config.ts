// vite.config.ts
import { defineConfig } from "vite";
import path from "path";
import { exports as packageExports } from "./package.json";

const assetEntries = Object.fromEntries(
  Object.keys(packageExports)
    .filter((key) => key.startsWith("./mui-icons/") || key.startsWith("./mui-illustrations/"))
    .map((key) => {
      const entry = `components/${key.slice(2)}`;
      return [entry, path.resolve(__dirname, `src/${entry}.ts`)];
    }),
);

export default defineConfig({
  server: {
    port: 12000,
    strictPort: true,
    hmr: {
      host: "localhost",
      port: 12000,
      protocol: "ws",
    },
  },
  build: {
    lib: {
      entry: {
        // FALLBACK ENTRY POINT
        index: path.resolve(__dirname, "src/index.ts"),
        // TOKENS (JS OPTION)
        "tokens/js": path.resolve(__dirname, "src/tokens/js/index.ts"),
        // ACCORDION
        "components/mui-accordion": path.resolve(__dirname, "src/components/mui-accordion"),
        "components/mui-accordion/group": path.resolve(__dirname, "src/components/mui-accordion/group"),
        "components/mui-accordion/core": path.resolve(__dirname, "src/components/mui-accordion/core"),
        "components/mui-accordion/inline": path.resolve(__dirname, "src/components/mui-accordion/inline"),
        "components/mui-accordion/block": path.resolve(__dirname, "src/components/mui-accordion/block"),
        // ADDON
        "components/mui-addon": path.resolve(__dirname, "src/components/mui-addon"),
        // ALERT
        "components/mui-alert": path.resolve(__dirname, "src/components/mui-alert"),
        // BADGE
        "components/mui-badge": path.resolve(__dirname, "src/components/mui-badge"),
        // BODY
        "components/mui-body": path.resolve(__dirname, "src/components/mui-body"),
        // BUTTON
        "components/mui-button": path.resolve(__dirname, "src/components/mui-button"),
        // BUTTON GROUP
        "components/mui-button-group": path.resolve(__dirname, "src/components/mui-button-group"),
        // DROPDOWN
        "components/mui-dropdown": path.resolve(__dirname, "src/components/mui-dropdown"),
        "components/mui-reveal": path.resolve(__dirname, "src/components/mui-reveal"),
        // CARD
        "components/mui-card": path.resolve(__dirname, "src/components/mui-card"),
        "components/mui-card/card": path.resolve(__dirname, "src/components/mui-card/card"),
        "components/mui-card/header": path.resolve(__dirname, "src/components/mui-card/header"),
        "components/mui-card/body": path.resolve(__dirname, "src/components/mui-card/body"),
        "components/mui-card/footer": path.resolve(__dirname, "src/components/mui-card/footer"),
        // CHIP
        "components/mui-chip": path.resolve(__dirname, "src/components/mui-chip"),
        "components/mui-chip-rail": path.resolve(__dirname, "src/components/mui-chip-rail"),
        // CAROUSEL
        "components/mui-carousel": path.resolve(__dirname, "src/components/mui-carousel"),
        "components/mui-carousel/controller": path.resolve(__dirname, "src/components/mui-carousel/controller"),
        "components/mui-carousel/panel": path.resolve(__dirname, "src/components/mui-carousel/panel"),
        // CODE
        "components/mui-code": path.resolve(__dirname, "src/components/mui-code/index.ts"),
        "components/mui-slide-frame": path.resolve(__dirname, "src/components/mui-slide-frame"),
        "components/mui-slide-section": path.resolve(__dirname, "src/components/mui-slide-section"),
        "components/mui-container": path.resolve(__dirname, "src/components/mui-container"),
        "components/mui-field": path.resolve(__dirname, "src/components/mui-field"),
        "components/mui-form-section": path.resolve(__dirname, "src/components/mui-form-section"),
        "components/mui-form-section-footer": path.resolve(__dirname, "src/components/mui-form-section-footer"),
        "components/mui-form-group": path.resolve(__dirname, "src/components/mui-form-group"),
        "components/mui-form-message": path.resolve(__dirname, "src/components/mui-form-message"),
        "components/mui-menu": path.resolve(__dirname, "src/components/mui-menu"),
        "components/mui-submenu": path.resolve(__dirname, "src/components/mui-submenu"),
        "components/mui-hint": path.resolve(__dirname, "src/components/mui-hint"),
        "components/mui-prompt": path.resolve(__dirname, "src/components/mui-prompt"),
        "components/mui-action-toggle": path.resolve(__dirname, "src/components/mui-action-toggle"),
        "components/mui-context-bar": path.resolve(__dirname, "src/components/mui-context-bar"),
        "components/mui-chat-message": path.resolve(__dirname, "src/components/mui-chat-message"),
        "components/mui-result-bar": path.resolve(__dirname, "src/components/mui-result-bar"),
        "components/mui-work-log": path.resolve(__dirname, "src/components/mui-work-log"),
        "components/mui-file-diff": path.resolve(__dirname, "src/components/mui-file-diff"),
        "components/mui-financial-chart": path.resolve(__dirname, "src/components/mui-financial-chart"),
        "components/mui-financial-bar-chart": path.resolve(__dirname, "src/components/mui-financial-bar-chart"),
        "components/mui-comparison-chart": path.resolve(__dirname, "src/components/mui-comparison-chart"),
        "components/mui-market-sparkline": path.resolve(__dirname, "src/components/mui-market-sparkline"),
        "components/mui-preview-chip": path.resolve(__dirname, "src/components/mui-preview-chip"),
        "components/mui-file-upload": path.resolve(__dirname, "src/components/mui-file-upload"),
        "components/mui-grid": path.resolve(__dirname, "src/components/mui-grid"),
        "components/mui-heading": path.resolve(__dirname, "src/components/mui-heading"),
        // DIALOG
        "components/mui-dialog": path.resolve(__dirname, "src/components/mui-dialog"),
        // DRAWER
        "components/mui-drawer": path.resolve(__dirname, "src/components/mui-drawer"),
        "components/mui-header-bar": path.resolve(__dirname, "src/components/mui-header-bar"),
        // ICONS
        "components/mui-icons": path.resolve(__dirname, "src/components/mui-icons"),
        "components/mui-illustrations": path.resolve(__dirname, "src/components/mui-illustrations"),
        ...assetEntries,
        // AVATAR
        "components/mui-avatar": path.resolve(__dirname, "src/components/mui-avatar"),
        "components/mui-avatar-group": path.resolve(__dirname, "src/components/mui-avatar-group"),
        // IMAGE
        "components/mui-image": path.resolve(__dirname, "src/components/mui-image"),
        "components/mui-file-icon": path.resolve(__dirname, "src/components/mui-file-icon"),
        // INPUT
        "components/mui-input": path.resolve(__dirname, "src/components/mui-input"),
        "components/mui-color-input": path.resolve(__dirname, "src/components/mui-color-input"),
        "components/mui-search-input": path.resolve(__dirname, "src/components/mui-search-input"),
        // CHIP INPUT
        "components/mui-chip-input": path.resolve(__dirname, "src/components/mui-chip-input"),
        "components/mui-combobox": path.resolve(__dirname, "src/components/mui-combobox"),
        // TEXTAREA
        "components/mui-textarea": path.resolve(__dirname, "src/components/mui-textarea"),
        // CHECKBOX
        "components/mui-checkbox": path.resolve(__dirname, "src/components/mui-checkbox"),
        // RADIO
        "components/mui-radio": path.resolve(__dirname, "src/components/mui-radio"),
        "components/mui-radio-group": path.resolve(__dirname, "src/components/mui-radio-group"),
        // LINK
        "components/mui-link": path.resolve(__dirname, "src/components/mui-link"),
        // LIST
        "components/mui-list": path.resolve(__dirname, "src/components/mui-list"),
        "components/mui-list/item": path.resolve(__dirname, "src/components/mui-list/item"),
        "components/mui-list/list": path.resolve(__dirname, "src/components/mui-list/list"),
        // LOADING
        "components/mui-loader": path.resolve(__dirname, "src/components/mui-loader"),
        "components/mui-skeleton": path.resolve(__dirname, "src/components/mui-skeleton"),
        "components/mui-spinner": path.resolve(__dirname, "src/components/mui-spinner"),
        "components/mui-status": path.resolve(__dirname, "src/components/mui-status"),
        "components/mui-media-player": path.resolve(__dirname, "src/components/mui-media-player"),
        "components/mui-model-viewer": path.resolve(__dirname, "src/components/mui-model-viewer"),
        "components/mui-avatar-chip": path.resolve(__dirname, "src/components/mui-avatar-chip"),
        "components/mui-video-thumbnail": path.resolve(__dirname, "src/components/mui-video-thumbnail"),
        "components/mui-range-input": path.resolve(__dirname, "src/components/mui-range-input"),
        // Message
        "components/mui-message": path.resolve(__dirname, "src/components/mui-message"),
        // PROGRESS
        "components/mui-progress": path.resolve(__dirname, "src/components/mui-progress"),
        "components/mui-progress-ring": path.resolve(__dirname, "src/components/mui-progress-ring"),
        // QUOTE
        "components/mui-quote": path.resolve(__dirname, "src/components/mui-quote"),
        // RESPONSIVE
        "components/mui-responsive": path.resolve(__dirname, "src/components/mui-responsive"),
        // RULE
        "components/mui-rule": path.resolve(__dirname, "src/components/mui-rule"),
        // SELECT
        "components/mui-select": path.resolve(__dirname, "src/components/mui-select"),
        // CALENDAR & DATE
        "components/mui-calendar": path.resolve(__dirname, "src/components/mui-calendar"),
        "components/mui-time-picker": path.resolve(__dirname, "src/components/mui-time-picker"),
        "components/mui-date-picker": path.resolve(__dirname, "src/components/mui-date-picker"),
        // SLAT
        "components/mui-slat": path.resolve(__dirname, "src/components/mui-slat"),
        "components/mui-slat/slat": path.resolve(__dirname, "src/components/mui-slat/slat"),
        "components/mui-slat/group": path.resolve(__dirname, "src/components/mui-slat/group"),
        // SMART CARD
        "components/mui-smart-card": path.resolve(__dirname, "src/components/mui-smart-card"),
        // STACK
        "components/mui-stack": path.resolve(__dirname, "src/components/mui-stack"),
        "components/mui-stack/hstack": path.resolve(__dirname, "src/components/mui-stack/hstack"),
        "components/mui-stack/vstack": path.resolve(__dirname, "src/components/mui-stack/vstack"),
        // STEPPER
        "components/mui-stepper": path.resolve(__dirname, "src/components/mui-stepper"),
        "components/mui-stepper/stepper": path.resolve(__dirname, "src/components/mui-stepper/stepper"),
        "components/mui-stepper/step": path.resolve(__dirname, "src/components/mui-stepper/step"),
        // SWITCH
        "components/mui-switch": path.resolve(__dirname, "src/components/mui-switch"),
        // TABLE
        "components/mui-table": path.resolve(__dirname, "src/components/mui-table"),
        "components/mui-table/table": path.resolve(__dirname, "src/components/mui-table/table"),
        "components/mui-table/cell": path.resolve(__dirname, "src/components/mui-table/cell"),
        "components/mui-table/row": path.resolve(__dirname, "src/components/mui-table/row"),
        "components/mui-table/row-group": path.resolve(__dirname, "src/components/mui-table/row-group"),
        // TAB BAR
        "components/mui-tabs": path.resolve(__dirname, "src/components/mui-tabs"),
        "components/mui-tabs/controller": path.resolve(__dirname, "src/components/mui-tabs/controller"),
        "components/mui-tabs/item": path.resolve(__dirname, "src/components/mui-tabs/item"),
        "components/mui-tabs/panel": path.resolve(__dirname, "src/components/mui-tabs/panel"),
        "components/mui-tabs/tab-bar": path.resolve(__dirname, "src/components/mui-tabs/tab-bar"),
        // UTILS
        "utils/part-map": path.resolve(__dirname, "src/utils/part-map"),
        // AGENT
        "agent/prompts": path.resolve(__dirname, "src/agent/prompts"),
        knowledge: path.resolve(__dirname, "src/knowledge"),
      },
      formats: ["es"],
      fileName: (_, entryName) => {
        const publishedEntryName = entryName.startsWith("node_modules/")
          ? entryName.replace("node_modules/", "vendor/")
          : entryName;

        return publishedEntryName === "index" ? "index.js" : `${publishedEntryName}/index.js`;
      },
    },
    outDir: "dist/esm",
    rollupOptions: {
      preserveEntrySignatures: "strict",
      output: {
        preserveModules: true,
        preserveModulesRoot: "src",
      },
    },
  },
});
