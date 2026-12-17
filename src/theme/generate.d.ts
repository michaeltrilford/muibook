export type ThemeMode = "light" | "dark";
export type ThemeExpression = "subtle" | "tinted" | "bold" | "immersive" | "surprise";
export type ThemeRadius = "square" | "soft" | "rounded" | "large" | "extra-large";
export type ThemeTokens = Record<string, string>;

export const expressions: readonly ThemeExpression[];
export const defaultRadius: "extra-large";
export const radiusPresets: Readonly<Record<ThemeRadius, readonly number[]>>;

export interface ThemeOptions {
  /** Six-digit hex colours. Supply 1–3 roles or 1–12 ramp stops from light to dark. */
  colour: string | readonly string[];
  brand?: string;
  palette?: "roles" | "ramp";
  font?: string;
  radius?: ThemeRadius;
  contrast?: "AA" | "AAA" | "APCA";
  expression?: ThemeExpression;
  /** Integer from 0 to 359. Save this to reproduce a Surprise me result. */
  variation?: number;
}

interface ThemePairing {
  mode: ThemeMode;
  token: string;
  background: string;
  lc: number;
}

export interface ThemeAPCACheck extends ThemePairing {
  /** Experimental minimum absolute Lc. */
  target: number;
}

export interface ThemeCheck extends ThemePairing {
  /** WCAG contrast ratio required for this pairing. */
  target: number;
  strength: number;
  ratio: number;
  aa: boolean;
  aaa: boolean;
  nonText: boolean;
}

export interface GeneratedTheme {
  brand: string;
  id: string;
  primitives: ThemeTokens;
  modes: Record<ThemeMode, ThemeTokens>;
  checks: ThemeCheck[];
  apcaChecks?: ThemeAPCACheck[];
  css: string;
}

/** Generates both modes synchronously. Throws for invalid settings or an unresolved pairing. */
export function generateTheme(options: ThemeOptions): GeneratedTheme;
/** Serializes trusted theme tokens as CSS scoped to the supplied brand ID. */
export function themeCSS(id: string, primitives: ThemeTokens, modes: GeneratedTheme["modes"]): string;
