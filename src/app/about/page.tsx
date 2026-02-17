import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — World of ASMR",
  description:
    "Learn about the World of ASMR directory, what ASMR is, and how we curated our list of 50 top ASMR artists from around the world.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="animate-fade-in-up">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
          About World of ASMR
        </h1>
        <p className="text-muted mb-10">
          Your curated guide to the global ASMR community
        </p>
      </div>

      <div className="space-y-8 animate-fade-in-up stagger-2">
        <Section title="What is ASMR?">
          <p>
            ASMR stands for <strong>Autonomous Sensory Meridian Response</strong>{" "}
            — a tingling sensation that typically begins on the scalp and moves
            down the back of the neck and upper spine. It is triggered by
            specific auditory or visual stimuli, such as whispering, tapping,
            scratching, or roleplay scenarios.
          </p>
          <p>
            Millions of people around the world use ASMR content to help with
            relaxation, stress relief, focus, and sleep. The ASMR community on
            YouTube alone spans over 500,000 channels and continues to grow
            rapidly.
          </p>
        </Section>

        <Section title="About This Directory">
          <p>
            World of ASMR is a fan-made directory that showcases{" "}
            <strong>50 of the world&apos;s most popular and influential ASMR
            artists</strong>. Our goal is to help newcomers discover amazing
            creators and provide existing fans with a comprehensive overview of
            the global ASMR landscape.
          </p>
          <p>
            We&apos;ve organized artists across four main categories:
          </p>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>
              <strong>Food & Mukbang</strong> — Eating sounds, cooking, and food
              content
            </li>
            <li>
              <strong>Roleplay & Whisper</strong> — Character roleplays, soft
              whispers, and personal attention
            </li>
            <li>
              <strong>Satisfying & Triggers</strong> — Kinetic sand, soap
              cutting, tapping, and sensory content
            </li>
            <li>
              <strong>Cinematic & Ambient</strong> — High-production ambient
              experiences and lifestyle content
            </li>
          </ul>
        </Section>

        <Section title="How Artists Were Selected">
          <p>
            Artists were selected based on a combination of subscriber count,
            influence within the ASMR community, content quality, and geographic
            diversity. We aimed to represent creators from as many countries and
            content styles as possible.
          </p>
          <p>
            Subscriber counts and other data are approximate and based on
            publicly available information. Numbers may change over time as
            channels continue to grow.
          </p>
        </Section>

        <Section title="Disclaimer">
          <p>
            This website is an independent, fan-made project and is{" "}
            <strong>not affiliated with, endorsed by, or connected to any of the
            listed ASMR creators</strong>. All trademarks and channel names
            belong to their respective owners.
          </p>
          <p>
            If you are a creator listed on this site and would like your
            information updated or removed, please reach out to us.
          </p>
        </Section>
      </div>

      <div className="mt-12 text-center animate-fade-in-up stagger-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-accent hover:bg-accent/80 text-white font-medium px-8 py-3 transition-colors shadow-lg shadow-accent/25"
        >
          ← Explore ASMR Artists
        </Link>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-surface border border-border p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-foreground mb-4">{title}</h2>
      <div className="space-y-3 text-sm sm:text-base text-muted leading-relaxed">
        {children}
      </div>
    </div>
  );
}
