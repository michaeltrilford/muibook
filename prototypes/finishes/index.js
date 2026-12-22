import "../../src/muibook/css/app.css";
import "../../src/muibook/css/themes/jal/brand.css";
import "../../src/muibook/css/themes/ana/brand.css";
import "../../src/muibook/css/themes/sensei/brand.css";
import "../../src/muibook/css/themes/paperclip/brand.css";
import "../../src/muibook/css/storefront-theme.js";
import "../../src/components/mui-button";
import "../../src/components/mui-select";
import "../../src/components/mui-stack/hstack";
import "../../src/components/mui-body";
import "../../src/components/mui-icons/heart";
import "../../src/components/mui-icons/star";
import "../../src/components/mui-icons/bookmark";
import "../../src/components/mui-icons/bolt";
import "../../src/components/mui-icons/camera";
import "../../src/components/mui-icons/toggle";
import "../../src/components/mui-icons/sun";
import "../../src/components/mui-icons/moon";
import "../../src/components/mui-reveal";
import "../../src/muibook/local-components/theme/dark-mode-toggle.js";
import { brandOptions } from "../../src/muibook/local-components/theme/brand.js";
import "../../src/muibook/story/components/mui-button/playground";
import "./style.css";

const main = document.querySelector("main");
main.innerHTML = `
        <header>
          <h1><svg viewBox="0 0 36 36" aria-hidden="true">
            <path d="M2 22l16 8 16-8v5l-16 8-16-8z" fill="currentColor"/>
            <path d="M2 14l16 8 16-8v5l-16 8-16-8z" fill="currentColor" opacity=".58"/>
            <path d="M2 10l16-8 16 8-16 8z" fill="currentColor"/>
          </svg><span>Muibook</span><span class="divider">/</span>Button finishes</h1>
          <mui-h-stack width="auto" height="auto" aligny="center" space="var(--space-200)">
            <mui-select id="brand" size="small" label="Brand" hide-label value="mui" options='${JSON.stringify(brandOptions)}'></mui-select>
            <dark-mode-toggle></dark-mode-toggle>
          </mui-h-stack>
        </header>
  <finish-playground></finish-playground>`;
main.querySelector("#brand").addEventListener("change", event => {
  document.documentElement.dataset.brand = event.currentTarget.value;
});
