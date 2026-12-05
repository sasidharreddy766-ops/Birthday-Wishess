export type ThemeId = "sky-blue" | "pink-blush" | "lavender-night";

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tagline: string;
  badge: string;
  available: boolean;
  isDark?: boolean;
  colors: {
    primary: string;
    accent: string;
    soft: string;
    card: string;
    bg: string;
    bgSecondary: string;
    text: string;
    catCoat: string;
    catAccent: string;
    heart: string;
  };
}

/**
 * Data-driven theme registry.
 * Admin selects the starting theme; user experience automatically transitions
 * into Sunflower (Step 6-8) and Lotus (Step 9-10).
 */
export const THEMES: Record<ThemeId, ThemeConfig> = {
  "sky-blue": {
    id: "sky-blue",
    name: "Sky Blue",
    tagline: "Bright sky blues, soft clouds & sunny warmth",
    badge: "Default 💙",
    available: true,
    colors: {
      primary: "#00C8FF",
      accent: "#5CDBFF",
      soft: "#8CE5FF",
      card: "#B8EFFF",
      bg: "#E3F8FF",
      bgSecondary: "#B8EFFF",
      text: "#0B3A53",
      catCoat: "#FFF9F2",
      catAccent: "#8CE5FF",
      heart: "#00C8FF",
    },
  },
  "pink-blush": {
    id: "pink-blush",
    name: "Pink Blush",
    tagline: "Rose-milk pastels & sweet blush clouds",
    badge: "Preview 🌸",
    available: true,
    colors: {
      primary: "#FF5C93",
      accent: "#FF8FB6",
      soft: "#FFB8D0",
      card: "#FFD6E4",
      bg: "#FFF0F5",
      bgSecondary: "#FFD6E4",
      text: "#5A1A33",
      catCoat: "#FFF8FA",
      catAccent: "#FFB8D0",
      heart: "#FF5C93",
    },
  },
  "lavender-night": {
    id: "lavender-night",
    name: "Lavender Night",
    tagline: "Starry twilight & dreamy lilac glow",
    badge: "Preview ✨",
    available: true,
    isDark: true,
    colors: {
      primary: "#A78BFA",
      accent: "#C4B5FD",
      soft: "#DDD6FE",
      card: "#3B2F63",
      bg: "#1E1638",
      bgSecondary: "#2D2152",
      text: "#F5F3FF",
      catCoat: "#FAF5FF",
      catAccent: "#C4B5FD",
      heart: "#F472B6",
    },
  },
};

export const THEME_LIST: ThemeConfig[] = [
  THEMES["sky-blue"],
  THEMES["pink-blush"],
  THEMES["lavender-night"],
];

export const SUNFLOWER_THEME = {
  yellow: "#FFC93C",
  center: "#7A4A1E",
  leaves: "#3FA34D",
  edgeBlue: "#00C8FF",
  edgeSoftBlue: "#8CE5FF",
};

export const LOTUS_THEME = {
  pink: "#FF8FB8",
  deepPink: "#E84A8A",
  blush: "#FFD6E7",
  cream: "#FFF4F8",
  leafGreen: "#5FAF7A",
  gold: "#F5C46B",
  text: "#5C1B3A",
};
