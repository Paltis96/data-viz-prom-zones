import basemap from "@/data/basemap-dark.json";

export const theme = {
  basemap,

  data: {
    competitor: "#21E18A",
    competitorStroke: "rgba(34, 176, 125, .45)",
    competitorLabel: "#f2f2f2",
    mask: "#000000",
    maskOpacity: 0.45,
  },

  ui: {
    surface: "oklch(21% .006 285.885)",
    surfaceRaised: "oklch(27.4% .006 286.033)",
    line: "oklch(27.4% .006 286.033)",
    overlay: "#000",
    fg: "oklch(96.7% .001 286.375)",
    fgStrong: "#fff",
    fgMuted: "oklch(87.1% .006 286.286)",
    fgSubtle: "oklch(70.5% .015 286.067)",
    accent: "oklch(51.1% .262 276.966)",
    accentHover: "oklch(45.7% .24 277.023)",
    accentActive: "oklch(58.5% .233 277.117)",
    onAccent: "#fff",
    neutral: "oklch(55.1% .027 264.364)",
    badge: "oklch(87.1% .006 286.286)",
    badgeFg: "oklch(94.6% .033 307.174)",
    toggleTrack: "oklch(44.2% .017 285.786)",
    valuePrice: "oklch(62.3% .214 259.815)",
    valuePotential: "oklch(69.6% .17 162.48)",
    scrollThumb: "#3f3f47",
    scrollThumbHover: "#4e4e51",
  },
};

const cssName = (key) => "--ui-" + key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());

export function applyUiTheme(t = theme) {
  const root = document.documentElement;
  for (const [key, value] of Object.entries(t.ui)) root.style.setProperty(cssName(key), value);
}
