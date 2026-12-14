import Link from "next/link";
import { profile, projects } from "@/data/portfolio";
import { ArrowIcon } from "./Icons";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--accent-soft),transparent_60%)] opacity-70" />
      <div className="relative mx-auto max-w-5xl px-5 pb-20 pt-20 sm:pb-28 sm:pt-28">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          {profile.role} · {profile.location}
        </p>
        <h1 id="hero-title" className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m {profile.name}.
          <span className="mt-2 block text-accent">{profile.tagline}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.intro}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent shadow-sm transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            View projects <ArrowIcon />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-5 py-3 font-semibold transition hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Contact me
          </Link>
        </div>
        <dl className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {projects.map((p) => (
            <div key={p.slug}>
              <dt className="sr-only">{p.title}</dt>
              <dd>
                <span className="block text-2xl font-bold tabular-nums text-fg">{p.metric.value}</span>
                <span className="text-sm text-muted">{p.metric.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
