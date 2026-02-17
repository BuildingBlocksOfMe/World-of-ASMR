import { getCategoryBgColor } from "@/lib/utils";

interface CategoryBadgeProps {
  category: string;
  size?: "sm" | "md";
}

const categoryEmojis: Record<string, string> = {
  "Food & Mukbang": "🍕",
  "Roleplay & Whisper": "🎭",
  "Satisfying & Triggers": "✨",
  "Cinematic & Ambient": "🎬",
};

export default function CategoryBadge({
  category,
  size = "sm",
}: CategoryBadgeProps) {
  const colorClasses = getCategoryBgColor(category);
  const sizeClasses =
    size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${colorClasses} ${sizeClasses}`}
    >
      <span>{categoryEmojis[category] || "🎵"}</span>
      {category}
    </span>
  );
}
