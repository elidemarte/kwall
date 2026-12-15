/**
 * Color palettes. Each has a light and a dark version; the theme toggle picks
 * between those, the palette switcher picks the palette.
 *
 * To add one, copy an entry and change the hexes. tests/content.test.ts checks
 * every text/background pair for WCAG AA contrast (4.5:1), so a palette that
 * would be hard to read fails the tests.
 *
 * "Panel" is the dark feature block (the hero's book card, the Speaking band,
 * the featured op-ed). "Highlight" is its accent: eyebrows on the panel and the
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

export type Palette = { id: string; name: string; note: string; light: Tokens; dark: Tokens };

export const palettes: Palette[] = [
  {
    id: "harbor",
    name: "Harbor Blue",
    note: "Crisp and modern: white paper, deep blue panels, sky-blue accents.",
    light: {
      bg: "#f6f8fb", surface: "#ffffff", sunken: "#e9eef5",
      ink: "#111c2d", muted: "#4f5d70", accent: "#1d5a9e",
      panel: "#0f3460", panelRaised: "#164274", onPanel: "#f2f6fb", onPanelMuted: "#a9c0dc",
      highlight: "#8fc6ff", highlightHover: "#aed5ff", onHighlight: "#0b2342",
    },
    dark: {
      bg: "#0e141c", surface: "#151d28", sunken: "#0a0f15",
      ink: "#e9eff7", muted: "#9fb0c4", accent: "#7fb6f0",
      panel: "#15243a", panelRaised: "#1c2f4a", onPanel: "#e9eff7", onPanelMuted: "#a3b6cc",
      highlight: "#8fc6ff", highlightHover: "#aed5ff", onHighlight: "#0b2342",
    },
  },
  {
    id: "navy-gold",
    name: "Navy & Gold",
    note: "The original look: cream paper, navy feature panels, gold accents.",
    light: {
      bg: "#f8f5ee", surface: "#fffdf8", sunken: "#efeadd",
      ink: "#171c2e", muted: "#565b6e", accent: "#7a5c14",
      panel: "#141a30", panelRaised: "#1c2442", onPanel: "#f6f1e6", onPanelMuted: "#aab1c9",
      highlight: "#e3c768", highlightHover: "#eed583", onHighlight: "#141a30",
    },
    dark: {
      bg: "#161412", surface: "#1f1c19", sunken: "#100e0d",
      ink: "#f2ede6", muted: "#aaa39a", accent: "#e08a6a",
      panel: "#24201c", panelRaised: "#2d2823", onPanel: "#f2ede6", onPanelMuted: "#b5aca2",
      highlight: "#e08a6a", highlightHover: "#e9a088", onHighlight: "#1a1310",
    },
  },
  {
    id: "burgundy",
    name: "Oxford Burgundy",
    note: "Academic and warm: blush paper, deep wine panels, champagne accents.",
    light: {
      bg: "#faf6f2", surface: "#fffcfa", sunken: "#f1e8e1",
      ink: "#231a1c", muted: "#62565a", accent: "#8a2433",
      panel: "#3b1219", panelRaised: "#4a1a22", onPanel: "#f8eee6", onPanelMuted: "#d0b7b3",
      highlight: "#e9c48f", highlightHover: "#f1d3a7", onHighlight: "#3b1219",
    },
    dark: {
      bg: "#171213", surface: "#211a1b", sunken: "#100c0d",
      ink: "#f3ebe7", muted: "#b3a5a3", accent: "#e2848f",
      panel: "#2a1a1d", panelRaised: "#34222a", onPanel: "#f3ebe7", onPanelMuted: "#c2b0ad",
      highlight: "#e9c48f", highlightHover: "#f1d3a7", onHighlight: "#231a1c",
    },
  },
  {
    id: "plum",
    name: "Plum & Rose",
    note: "Deep aubergine panels with soft rose accents: warm, a little unexpected.",
    light: {
      bg: "#f9f6f8", surface: "#fffdfe", sunken: "#efe8ee",
      ink: "#221a23", muted: "#5d535f", accent: "#7d3a6b",
      panel: "#34193a", panelRaised: "#42224a", onPanel: "#f7eff5", onPanelMuted: "#cbb5c8",
      highlight: "#e8b4c0", highlightHover: "#f0c8d1", onHighlight: "#34193a",
    },
    dark: {
      bg: "#161217", surface: "#1f1a21", sunken: "#0f0c10",
      ink: "#f2ecf1", muted: "#b0a4ae", accent: "#d99ac4",
      panel: "#281d2b", panelRaised: "#322536", onPanel: "#f2ecf1", onPanelMuted: "#bfb0bc",
      highlight: "#e8b4c0", highlightHover: "#f0c8d1", onHighlight: "#1f1a21",
    },
  },
  {
    id: "forest",
    name: "Forest & Brass",
    note: "Library green with brass accents on soft parchment.",
    light: {
      bg: "#f4f3ec", surface: "#fcfbf6", sunken: "#e8e7dc",
      ink: "#18221d", muted: "#4f5b53", accent: "#2b5e43",
      panel: "#1b3328", panelRaised: "#234034", onPanel: "#f1f0e6", onPanelMuted: "#afc2b5",
      highlight: "#d6b36a", highlightHover: "#e2c587", onHighlight: "#1b3328",
    },
    dark: {
      bg: "#111714", surface: "#18201c", sunken: "#0c100e",
      ink: "#ebefe9", muted: "#a2b0a7", accent: "#86c4a0",
      panel: "#1a2721", panelRaised: "#22322a", onPanel: "#ebefe9", onPanelMuted: "#a9b9af",
      highlight: "#d6b36a", highlightHover: "#e2c587", onHighlight: "#111714",
    },
  },
  {
    id: "editorial",
    name: "Editorial Red",
    note: "Black, white and red, echoing the Polarized jacket.",
    light: {
      bg: "#fafaf8", surface: "#ffffff", sunken: "#efefec",
      ink: "#141414", muted: "#555553", accent: "#b3261e",
      panel: "#161616", panelRaised: "#222222", onPanel: "#f5f5f2", onPanelMuted: "#b5b5b0",
      highlight: "#ef5b4d", highlightHover: "#f27a6e", onHighlight: "#141414",
    },
    dark: {
      bg: "#121212", surface: "#1b1b1b", sunken: "#0b0b0b",
      ink: "#f2f2ef", muted: "#a8a8a3", accent: "#f0675a",
      panel: "#1e1e1e", panelRaised: "#282828", onPanel: "#f2f2ef", onPanelMuted: "#b0b0ab",
      highlight: "#ef5b4d", highlightHover: "#f27a6e", onHighlight: "#141414",
    },
  },
  {
    id: "slate",
    name: "Slate & Copper",
    note: "Cool gray with copper accents: the most understated option.",
    light: {
      bg: "#f4f5f6", surface: "#ffffff", sunken: "#e8eaec",
      ink: "#1b2027", muted: "#565e69", accent: "#94491c",
      panel: "#2a313b", panelRaised: "#343d49", onPanel: "#f3f4f6", onPanelMuted: "#b3bcc8",
      highlight: "#e0a06a", highlightHover: "#e8b688", onHighlight: "#1b2027",
    },
    dark: {
      bg: "#13161a", surface: "#1b1f25", sunken: "#0d0f12",
      ink: "#eceef1", muted: "#a3abb6", accent: "#e8a274",
      panel: "#20252c", panelRaised: "#2a3038", onPanel: "#eceef1", onPanelMuted: "#aab2bd",
      highlight: "#e0a06a", highlightHover: "#e8b688", onHighlight: "#13161a",
    },
  },
];

/** Shown to visitors who have not picked one. */
export const defaultPalette = "harbor";

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

/** CSS custom properties for one palette mode, using the names globals.css and Tailwind expect. */
function vars(t: Tokens) {
  return [
    `--bg:${t.bg}`, `--surface:${t.surface}`, `--sunken:${t.sunken}`,
    `--ink:${t.ink}`, `--muted:${t.muted}`,
    `--line:rgb(${rgb(t.ink)} / 0.14)`,
    `--accent:${t.accent}`, `--accent-soft:rgb(${rgb(t.accent)} / 0.1)`,
    `--navy:${t.panel}`, `--navy-raised:${t.panelRaised}`,
    `--cream:${t.onPanel}`, `--cream-muted:${t.onPanelMuted}`,
    `--gold:${t.highlight}`, `--gold-hover:${t.highlightHover}`, `--on-gold:${t.onHighlight}`,
  ].join(";");
}

/** Stylesheet for every palette, keyed by the `data-palette` attribute on <html>. */
export function paletteCss() {
  return palettes
    .map(
      (p) =>
        `:root[data-palette="${p.id}"]{${vars(p.light)}}` +
        `:root[data-palette="${p.id}"].dark{${vars(p.dark)}}`,
    )
    .join("\n");
}
