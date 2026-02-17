"use client";

import { useState, useMemo } from "react";
import { artists, getAllCountries, type Category } from "@/data/artists";
import FilterBar from "./FilterBar";
import ArtistCard from "./ArtistCard";

export default function ArtistGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(
    "All"
  );
  const [selectedCountry, setSelectedCountry] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const countries = useMemo(() => getAllCountries(), []);

  const filteredArtists = useMemo(() => {
    return artists.filter((artist) => {
      if (selectedCategory !== "All" && artist.category !== selectedCategory) {
        return false;
      }
      if (selectedCountry && artist.country !== selectedCountry) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          artist.name.toLowerCase().includes(q) ||
          artist.country.toLowerCase().includes(q) ||
          artist.niche.toLowerCase().includes(q) ||
          artist.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, selectedCountry, searchQuery]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <FilterBar
        selectedCategory={selectedCategory}
        selectedCountry={selectedCountry}
        searchQuery={searchQuery}
        countries={countries}
        onCategoryChange={setSelectedCategory}
        onCountryChange={setSelectedCountry}
        onSearchChange={setSearchQuery}
        resultCount={filteredArtists.length}
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredArtists.map((artist, i) => (
          <ArtistCard key={artist.id} artist={artist} index={i} />
        ))}
      </div>

      {filteredArtists.length === 0 && (
        <div className="mt-16 text-center">
          <span className="text-5xl">🔍</span>
          <p className="mt-4 text-lg text-muted">No artists found</p>
          <p className="mt-1 text-sm text-muted/60">
            Try adjusting your filters or search query
          </p>
          <button
            onClick={() => {
              setSelectedCategory("All");
              setSelectedCountry("");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/20 px-5 py-2 text-sm text-accent-light border border-accent/30 hover:bg-accent/30 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </section>
  );
}
