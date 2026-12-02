import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark, WaveEdge } from "@/components/brand/Wordmark";
import { REGION, SISTER } from "@/lib/region";

export const metadata: Metadata = {
  title: `About · ${REGION.name}`,
  description: `Who built ${REGION.name}, why, where the data comes from, and how to use it responsibly.`,
};

const REPO = "https://github.com/mcsplat/bay-flood";

const SOURCES: [string, string, string][] = [
  ["National Weather Service", "Flood, flash flood, coastal flood, and surf alerts, plus the rain forecast", "about every 2 minutes"],
  ["Cal OES evacuation zones", "County evacuation orders, warnings, and shelter-in-place zones", "about every 2 minutes"],
  ["NOAA Tides & Currents", `${REGION.tidePanel}, predicted tides, and flood thresholds`, "about every 6 minutes"],
  ["NOAA National Water Prediction Service (USGS gauges)", "Creek and river levels, flood stages, and official river forecasts", "about every 5 minutes"],
  ["California Geological Survey and Cal OES", "Tsunami Hazard Areas for evacuation planning", "when the state reissues a county map"],
  ["Caltrans Lane Closure System", "State highway closures crews have in place", "about every 5 minutes"],
  ...(REGION.chp511 ? [["511 SF Bay", "CHP reports of flooding on the road", "about every 5 minutes"] as [string, string, string]] : []),
  [`Cal OES (mirroring ${REGION.utilities})`, "Active power outages and outage areas", "about every 15 minutes"],
  ["Caltrans", "Traffic camera stills and live video", "every few minutes"],
];

export default function AboutPage() {
  return (
    <main className="w-full">
      <div className="bg-gradient-to-br from-brand-navy to-brand-deep pt-[env(safe-area-inset-top)] text-white">
        <div className="mx-auto max-w-2xl px-4 pb-6 pt-8 sm:pt-12">
          <Link href="/" className="text-sm font-medium text-brand-foam hover:text-white">
            ← Back to the map
          </Link>
          <h1 className="mt-6">
            <Wordmark tone="light" size="md" tagline="About this project" />
          </h1>
        </div>
        <WaveEdge />
      </div>

      <div className="mx-auto max-w-2xl px-4 pb-14">

      <div
        role="note"
        className="mt-6 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm leading-relaxed"
      >
        <p className="font-semibold">Informative, not authoritative</p>
        <p className="mt-1">
          {REGION.name} pulls together public data so you can see what&apos;s happening in one place. It is not an
          official warning service and it can be wrong, late, or incomplete. Feeds go down, sensors fail, and
          forecasts and trend estimates are only estimates. Always follow evacuation orders and instructions from
          local officials, and call 911 in an emergency.
        </p>
      </div>

      <Section title="Who I am">
        <p>Matt Carter originally built this app. This fork is for personal testing.</p>
      </Section>

      <Section title="Why I built this">
        <p>
          When a big storm rolls through {REGION.place}, the information you need is scattered: weather alerts in one
          place, creek gauges in another, tide tables somewhere else, outage maps and traffic cameras on yet more
          sites. Wildfire season has apps that pull everything into a single, live picture. Flooding deserved the
          same.
        </p>
        <p>
          The goal is simple: help people see what&apos;s happening right now, and which way things are heading, so
          they can make better decisions about where to go and when to stay put.
        </p>
        {SISTER.siteUrl && (
          <p>
            Looking for {SISTER.place}?{" "}
            <a href={SISTER.siteUrl} className="font-medium text-accent underline-offset-2 hover:underline">
              {SISTER.name}
            </a>{" "}
            uses the same sources and works the same way.
          </p>
        )}
      </Section>

      <Section title="Where the data comes from">
        <ul className="divide-y divide-border rounded-xl border border-border bg-surface">
          {SOURCES.map(([name, what, how]) => (
            <li key={name} className="px-4 py-3">
              <p className="text-sm font-medium">{name}</p>
              <p className="text-sm text-muted">
                {what} · refreshed {how}
              </p>
            </li>
          ))}
        </ul>
        <p>
          Estimates such as projected high tides and trend directions are calculated by this app from that data. They
          are labeled as estimates wherever they appear.
        </p>
      </Section>

      <Section title="Use it responsibly">
        <ul className="list-disc space-y-1 pl-5">
          <li>Never drive or walk into flood water. Six inches of moving water can knock you down; a foot can float a car.</li>
          <li>Don&apos;t stop on a freeway or near flood water to check a traffic camera in person.</li>
          <li>Treat downed power lines as live, and stay out of standing water near them.</li>
          <li>Sign up for your county&apos;s official emergency alerts; this app does not replace them.</li>
        </ul>
      </Section>

      <Section title="Open source">
        <p>
          {REGION.name} is open source under the{" "}
          <a href={`${REPO}/blob/main/LICENSE`} className="font-medium text-accent underline-offset-2 hover:underline">
            MIT License
          </a>
          . Anyone can read the code, run it, and build on it.
        </p>
        <p>
          Contributions are encouraged: pull requests, bug reports, and ideas for new data sources (county creek
          sensors, emergency shelters, road closures) all make it more useful for everyone. The{" "}
          <a href={`${REPO}/blob/main/CONTRIBUTING.md`} className="font-medium text-accent underline-offset-2 hover:underline">
            contributing guide
          </a>{" "}
          explains how to get started.
        </p>
      </Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 text-[15px] leading-relaxed">{children}</div>
    </section>
  );
}
