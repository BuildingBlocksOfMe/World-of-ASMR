import Image from "next/image";
import Link from "next/link";
import type { Artist } from "@/data/artists";
import { getCountryFlag, getCategoryColor, getYouTubeThumbnail } from "@/lib/utils";
import CategoryBadge from "./CategoryBadge";

interface ArtistCardProps {
  artist: Artist;
  index: number;
}

export default function ArtistCard({ artist, index }: ArtistCardProps) {
  const gradientClass = getCategoryColor(artist.category);
  const hasThumbnail = artist.videoId !== "";

  return (
    <Link
      href={`/artist/${artist.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl bg-surface border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${Math.min(index * 50, 500)}ms` }}
    >
      <div className="relative h-40 overflow-hidden">
        {hasThumbnail ? (
          <Image
            src={getYouTubeThumbnail(artist.videoId)}
            alt={artist.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {!hasThumbnail && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-5xl font-bold text-white/30 select-none group-hover:scale-110 transition-transform duration-300"
              style={{ textShadow: "0 2px 10px rgba(0,0,0,0.3)" }}
            >
              {artist.name.charAt(0)}
            </span>
          </div>
        )}

        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/50 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-white">
            {getCountryFlag(artist.country)} {artist.country}
          </span>
        </div>
        <div className="absolute bottom-3 left-3">
          <CategoryBadge category={artist.category} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-foreground group-hover:text-accent-light transition-colors line-clamp-1">
          {artist.name}
        </h3>

        <p className="mt-1 text-xs text-muted line-clamp-1">{artist.niche}</p>

        <p className="mt-2 text-sm text-muted/80 line-clamp-2 flex-1">
          {artist.description}
        </p>

        <div className="mt-3 flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-1.5">
            <svg
              className="h-4 w-4 text-red-500"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            <span className="text-sm font-medium text-foreground">
              {artist.subscribers}
            </span>
          </div>
          <span className="text-xs text-accent-light group-hover:translate-x-1 transition-transform">
            View Profile →
          </span>
        </div>
      </div>
    </Link>
  );
}
