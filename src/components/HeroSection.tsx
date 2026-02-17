export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-background to-indigo-900/20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-accent/10 via-transparent to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32 text-center">
        <div className="animate-float inline-block mb-6">
          <span className="text-6xl sm:text-7xl">🎧</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight animate-fade-in-up">
          <span className="bg-gradient-to-r from-white via-purple-200 to-accent-light bg-clip-text text-transparent">
            World of ASMR
          </span>
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-muted max-w-2xl mx-auto animate-fade-in-up stagger-2">
          Discover 50 of the world&apos;s most beloved ASMR artists. From
          soothing whispers to satisfying triggers — find your perfect tingle.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-in-up stagger-3">
          <Stat number="50" label="Artists" />
          <Stat number="15+" label="Countries" />
          <Stat number="300M+" label="Total Subscribers" />
          <Stat number="4" label="Categories" />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-surface/80 border border-border px-4 py-2">
      <span className="text-sm font-bold text-accent-light">{number}</span>
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}
