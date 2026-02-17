export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[&]/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getCountryFlag(country: string): string {
  const flags: Record<string, string> = {
    USA: "🇺🇸",
    Japan: "🇯🇵",
    "South Korea": "🇰🇷",
    Canada: "🇨🇦",
    Germany: "🇩🇪",
    UK: "🇬🇧",
    France: "🇫🇷",
    Russia: "🇷🇺",
    China: "🇨🇳",
    Turkey: "🇹🇷",
    Australia: "🇦🇺",
    India: "🇮🇳",
    Spain: "🇪🇸",
    Brazil: "🇧🇷",
    Unknown: "🌍",
  };
  return flags[country] || "🌍";
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    "Food & Mukbang": "from-orange-500 to-red-500",
    "Roleplay & Whisper": "from-purple-500 to-indigo-500",
    "Satisfying & Triggers": "from-cyan-500 to-blue-500",
    "Cinematic & Ambient": "from-emerald-500 to-teal-500",
  };
  return colors[category] || "from-gray-500 to-gray-600";
}

export function getCategoryBgColor(category: string): string {
  const colors: Record<string, string> = {
    "Food & Mukbang": "bg-orange-500/20 text-orange-300 border-orange-500/30",
    "Roleplay & Whisper":
      "bg-purple-500/20 text-purple-300 border-purple-500/30",
    "Satisfying & Triggers":
      "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    "Cinematic & Ambient":
      "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  };
  return colors[category] || "bg-gray-500/20 text-gray-300 border-gray-500/30";
}

export function formatSubscribers(subs: string): string {
  return `${subs} subscribers`;
}

export function getYouTubeThumbnail(
  videoId: string,
  quality: "default" | "mqdefault" | "hqdefault" | "maxresdefault" = "hqdefault"
): string {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
}
