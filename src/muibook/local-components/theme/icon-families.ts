import { setIconFamily, type IconFamily } from "../../../components/mui-icons/family";

type WebsiteFamily = {
  id: IconFamily;
  label: string;
  brand?: string;
  load?: () => Promise<unknown>;
};

const builtIn: WebsiteFamily = { id: "sf-symbols", label: "SF Symbols" };

// Brand pairings belong to the website. Each optional import registers just one family.
export const iconFamilies: WebsiteFamily[] = [
  builtIn,
  { id: "soft", label: "Soft", load: () => import("../../../components/mui-icons/families/soft") },
  { id: "cut", label: "Cut", load: () => import("../../../components/mui-icons/families/cut") },
  { id: "echo", label: "Echo", load: () => import("../../../components/mui-icons/families/echo") },
  { id: "fold", label: "Fold", load: () => import("../../../components/mui-icons/families/fold") },
  { id: "grove", label: "Grove", brand: "sensei", load: () => import("../../../components/mui-icons/families/grove") },
  { id: "zine", label: "Zine", brand: "paperclip", load: () => import("../../../components/mui-icons/families/zine") },
  { id: "jal", label: "JAL", brand: "jal", load: () => import("../../../components/mui-icons/families/jal") },
  { id: "ana", label: "ANA", brand: "ana", load: () => import("../../../components/mui-icons/families/ana") },
];

export function brandIconFamily(brand = "mui") {
  return iconFamilies.find(family => family.brand === brand) ?? builtIn;
}

export function syncBrandIcons() {
  const family = brandIconFamily(document.documentElement.dataset.brand);
  // Select synchronously so an earlier import finishing late cannot undo a brand switch.
  setIconFamily(family.id);
  family.load?.().catch(error => {
    console.warn(`Couldn’t load ${family.label} icons. Using SF Symbols.`, error);
  });
}
