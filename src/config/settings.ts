export interface UserSettings {
  searchEngine: "google" | "duckduckgo" | "bing";
  timeFormat24h: boolean;
  showSeconds: boolean;
  openInNewTab: boolean;
  glowIntensity: "subtle" | "vibrant" | "max";
}

export const DEFAULT_SETTINGS: UserSettings = {
  searchEngine: "google",
  timeFormat24h: false,
  showSeconds: true,
  openInNewTab: true,
  glowIntensity: "vibrant",
};

export const SEARCH_ENGINES: Record<
  UserSettings["searchEngine"],
  { name: string; url: (q: string) => string; hint: string }
> = {
  google: {
    name: "Google",
    url: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}`,
    hint: "google.com",
  },
  duckduckgo: {
    name: "DuckDuckGo",
    url: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}`,
    hint: "duckduckgo.com",
  },
  bing: {
    name: "Bing",
    url: (q) => `https://www.bing.com/search?q=${encodeURIComponent(q)}`,
    hint: "bing.com",
  },
};
