/**
 * The site's colors: Harbor Blue, light. app/layout.tsx turns these into the CSS
 * custom properties globals.css and Tailwind use.
 *
 * tests/content.test.ts checks every text/background pair for WCAG AA contrast
 * (4.5:1), so a change that would be hard to read fails the tests.
 *
 * "Panel" is the deep-blue feature block (the hero's book card, the featured
 * Public Voice pieces, the Events section, the footer). "Highlight" is its accent: eyebrows on the panel and the
 * filled "Order Book" / "Invite to Speak" buttons.
 */
export type Tokens = {
  /** Page background, card surface, and the recessed section background. */
  bg: string;
  surface: string;
  sunken: string;
  /** Body text and secondary text. */
  ink: string;
  muted: string;
  /** Eyebrows, icons, link underlines on the page. */
  accent: string;
  panel: string;
  panelRaised: string;
  onPanel: string;
  onPanelMuted: string;
  highlight: string;
  highlightHover: string;
  /** Text on a highlight-filled button. */
  onHighlight: string;
};

export const theme: Tokens = {
  bg: "#f6f8fb", surface: "#ffffff", sunken: "#e9eef5",
  ink: "#111c2d", muted: "#4f5d70", accent: "#1d5a9e",
  panel: "#0f3460", panelRaised: "#164274", onPanel: "#f2f6fb", onPanelMuted: "#a9c0dc",
  highlight: "#8fc6ff", highlightHover: "#aed5ff", onHighlight: "#0b2342",
};

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

/**
 * The tokens as CSS custom properties on :root. The navy/cream/gold names are
 * historical (the first design was navy and gold); they map to panel/onPanel/highlight.
 */
export function themeCss() {
  const t = theme;
  return `:root{${[
    `--bg:${t.bg}`, `--surface:${t.surface}`, `--sunken:${t.sunken}`,
    `--ink:${t.ink}`, `--muted:${t.muted}`,
    `--line:rgb(${rgb(t.ink)} / 0.14)`,
    `--accent:${t.accent}`, `--accent-soft:rgb(${rgb(t.accent)} / 0.1)`,
    `--navy:${t.panel}`, `--navy-raised:${t.panelRaised}`,
    `--cream:${t.onPanel}`, `--cream-muted:${t.onPanelMuted}`,
    `--gold:${t.highlight}`, `--gold-hover:${t.highlightHover}`, `--on-gold:${t.onHighlight}`,
  ].join(";")}}`;
}
