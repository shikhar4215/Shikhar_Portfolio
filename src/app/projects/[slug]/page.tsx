import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";
import { ArrowIcon, GitHubIcon } from "@/components/Icons";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, type: "article" },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <Link href="/#projects" className="inline-flex items-center gap-1 text-sm text-muted hover:text-accent">
        <ArrowIcon className="h-4 w-4 rotate-180" /> All projects
      </Link>

      <header className="mt-8">
        <p className="text-sm text-muted">{p.date}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">{p.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">{p.summary}</p>
        <div className="mt-6 flex flex-wrap items-end gap-x-10 gap-y-4 border-y border-line py-6">
          <div>
            <p className="text-4xl font-bold tabular-nums text-accent">{p.metric.value}</p>
            <p className="text-sm text-muted">{p.metric.label}</p>
          </div>
          <ul className="flex flex-wrap gap-1.5" aria-label="Tools used">
            {p.tags.map((t) => (
              <li key={t} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {p.links.github && (
            <a href={p.links.github} className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent hover:opacity-90">
              <GitHubIcon className="h-4 w-4" /> View code on GitHub
            </a>
          )}
          {p.links.demo && (
            <a href={p.links.demo} className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold hover:border-accent hover:text-accent">
              {p.links.demoLabel ?? "Live demo"}
            </a>
          )}
        </div>
      </header>

      <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-white">
        <Image src={p.thumbnail.src} alt={p.thumbnail.alt} fill priority sizes="(min-width: 768px) 720px, 100vw" className="object-contain" />
      </div>

      <div className="mt-12 space-y-12 leading-relaxed">
        <Reveal>
          <h2 className="text-2xl font-bold">The problem</h2>
          <p className="mt-3 text-muted">{p.problem}</p>
        </Reveal>
        <Reveal>
          <h2 className="text-2xl font-bold">Approach</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted marker:font-semibold marker:text-accent">
            {p.approach.map((s) => (
              <li key={s.slice(0, 24)}>{s}</li>
            ))}
          </ol>
        </Reveal>
        <Reveal>
          <h2 className="text-2xl font-bold">My role</h2>
          <p className="mt-3 text-muted">{p.role}</p>
        </Reveal>
        <Reveal>
          <h2 className="text-2xl font-bold">Results</h2>
          <ul className="mt-3 space-y-3">
            {p.results.map((r) => (
              <li key={r.slice(0, 24)} className="rounded-xl border-l-4 border-accent bg-surface p-4 text-muted ring-1 ring-line">
                {r}
              </li>
            ))}
          </ul>
        </Reveal>
        {p.screenshots.some((s) => s.src !== p.thumbnail.src) && (
          <section aria-labelledby="shots">
            <h2 id="shots" className="text-2xl font-bold">Screenshots</h2>
            <div className="mt-4 space-y-8">
              {p.screenshots.filter((s) => s.src !== p.thumbnail.src).map((s) => (
                <Reveal key={s.src}>
                  <figure>
                    <Image src={s.src} alt={s.alt} width={1600} height={900} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full rounded-xl border border-line bg-white" />
                    {s.caption && <figcaption className="mt-2 text-sm text-muted">{s.caption}</figcaption>}
                  </figure>
                </Reveal>
              ))}
            </div>
          </section>
        )}
      </div>

      <nav aria-label="More projects" className="mt-16 border-t border-line pt-8">
        <Link href={`/projects/${next.slug}`} className="group block">
          <span className="text-sm text-muted">Next project</span>
          <span className="mt-1 flex items-center gap-2 text-lg font-semibold group-hover:text-accent">
            {next.title} <ArrowIcon />
          </span>
        </Link>
      </nav>
    </article>
  );
}
