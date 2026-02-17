"use client";

import { categories, type Category } from "@/data/artists";

interface FilterBarProps {
  selectedCategory: Category | "All";
  selectedCountry: string;
  searchQuery: string;
  countries: string[];
  onCategoryChange: (category: Category | "All") => void;
  onCountryChange: (country: string) => void;
  onSearchChange: (query: string) => void;
  resultCount: number;
}

const categoryEmojis: Record<string, string> = {
  All: "🌐",
  "Food & Mukbang": "🍕",
  "Roleplay & Whisper": "🎭",
  "Satisfying & Triggers": "✨",
  "Cinematic & Ambient": "🎬",
};

export default function FilterBar({
  selectedCategory,
  selectedCountry,
  searchQuery,
  countries,
  onCategoryChange,
  onCountryChange,
  onSearchChange,
  resultCount,
}: FilterBarProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search artists by name, country, or niche..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full rounded-xl bg-surface border border-border py-3 pl-12 pr-4 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent/50 transition-all"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...categories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
              selectedCategory === cat
                ? "bg-accent text-white shadow-lg shadow-accent/25"
                : "bg-surface text-muted border border-border hover:border-accent/30 hover:text-foreground"
            }`}
          >
            <span>{categoryEmojis[cat]}</span>
            {cat}
          </button>
        ))}

        <div className="ml-auto flex items-center gap-2">
          <select
            value={selectedCountry}
            onChange={(e) => onCountryChange(e.target.value)}
            className="rounded-lg bg-surface border border-border py-2 pl-3 pr-8 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 appearance-none cursor-pointer"
          >
            <option value="">All Countries</option>
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="text-sm text-muted">
        Showing{" "}
        <span className="font-semibold text-accent-light">{resultCount}</span>{" "}
        artist{resultCount !== 1 ? "s" : ""}
      </div>
    </div>
  );
}
