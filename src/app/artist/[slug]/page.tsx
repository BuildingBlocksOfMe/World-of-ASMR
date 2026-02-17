import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { artists, getArtistBySlug, getRelatedArtists } from "@/data/artists";
import { getCountryFlag, getCategoryColor, getYouTubeThumbnail } from "@/lib/utils";
import CategoryBadge from "@/components/CategoryBadge";
import ArtistCard from "@/components/ArtistCard";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return artists.map((artist) => ({
    slug: artist.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);
  if (!artist) return { title: "Artist Not Found" };

  return {
    title: `${artist.name} — World of ASMR`,
    description: artist.description,
  };
}

export default async function ArtistPage({ params }: PageProps) {
  const { slug } = await params;
  const artist = getArtistBySlug(slug);

  if (!artist) {
    notFound();
  }

  const relatedArtists = getRelatedArtists(artist, 3);
  const gradientClass = getCategoryColor(artist.category);
  const hasThumbnail = artist.videoId !== "";

  return (
    <div>
      <div
        className={`relative h-48 sm:h-64 overflow-hidden`}
      >
        {hasThumbnail ? (
          <Image
            src={getYouTubeThumbnail(artist.videoId, "maxresdefault")}
            alt={artist.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        ) : (
          <div
            className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
        {!hasThumbnail && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-8xl sm:text-9xl font-bold text-white/20 select-none">
              {artist.name.charAt(0)}
            </span>
          </div>
        )}
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-12 mb-8">
          <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-start gap-4">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground">
                    {artist.name}
                  </h1>
                  <span className="text-2xl">
                    {getCountryFlag(artist.country)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <CategoryBadge category={artist.category} size="md" />
                  <span className="text-sm text-muted">
                    {artist.country}
                  </span>
                  <span className="text-muted">·</span>
                  <span className="text-sm text-muted">{artist.niche}</span>
                </div>

                <p className="text-base text-muted leading-relaxed">
                  {artist.description}
                </p>
              </div>

              <div className="flex flex-col items-center gap-2 sm:ml-4 shrink-0">
                <div className="flex items-center gap-2 rounded-xl bg-background border border-border px-5 py-3">
                  <svg
                    className="h-5 w-5 text-red-500"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                  <div className="text-center">
                    <div className="text-xl font-bold text-foreground">
                      {artist.subscribers}
                    </div>
                    <div className="text-xs text-muted">Subscribers</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
          <div className="rounded-2xl bg-surface border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Featured Video
            </h2>
            <div className="flex items-start gap-3">
              <div
                className={`shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${gradientClass} flex items-center justify-center`}
              >
                <svg
                  className="h-5 w-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground leading-snug">
                  {artist.featuredVideo}
                </p>
                <p className="mt-1 text-xs text-muted">Most Popular Upload</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-surface border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Quick Info
            </h2>
            <dl className="space-y-3">
              <div className="flex justify-between">
                <dt className="text-sm text-muted">Channel</dt>
                <dd className="text-sm font-medium text-foreground">
                  {artist.youtubeHandle}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-muted">Country</dt>
                <dd className="text-sm font-medium text-foreground">
                  {getCountryFlag(artist.country)} {artist.country}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-sm text-muted">Category</dt>
                <dd className="text-sm font-medium text-foreground">
                  {artist.category}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mb-8">
          <a
            href={artist.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold py-4 px-6 transition-colors shadow-lg shadow-red-600/20"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            Visit {artist.name} on YouTube
          </a>
        </div>

        {relatedArtists.length > 0 && (
          <div className="mb-12">
            <h2 className="text-xl font-bold text-foreground mb-6">
              Similar Artists
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {relatedArtists.map((related, i) => (
                <ArtistCard key={related.id} artist={related} index={i} />
              ))}
            </div>
          </div>
        )}

        <div className="mb-12 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-accent-light hover:text-accent transition-colors"
          >
            ← Back to all artists
          </Link>
        </div>
      </div>
    </div>
  );
}
