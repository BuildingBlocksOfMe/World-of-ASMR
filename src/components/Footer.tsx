export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🎧</span>
              <span className="text-lg font-bold text-foreground">
                World of ASMR
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Your ultimate guide to the world&apos;s most popular ASMR artists.
              Discover creators from around the globe and find your perfect
              tingle triggers.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Categories
            </h3>
            <ul className="space-y-2 text-sm text-muted">
              <li>🍕 Food & Mukbang</li>
              <li>🎭 Roleplay & Whisper</li>
              <li>✨ Satisfying & Triggers</li>
              <li>🎬 Cinematic & Ambient</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-3">
              About
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              This site is a fan-made directory of ASMR creators. All channel
              data and subscriber counts are approximate and sourced from public
              information.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} World of ASMR. Made with 💜 for
            the ASMR community. Not affiliated with any listed creators.
          </p>
        </div>
      </div>
    </footer>
  );
}
