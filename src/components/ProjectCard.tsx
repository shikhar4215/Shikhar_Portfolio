import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ArrowIcon, GitHubIcon } from "./Icons";

export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-line bg-accent-soft">
        <Image
          src={p.thumbnail.src}
          alt={p.thumbnail.alt}
          fill
          sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-3xl font-bold tabular-nums text-accent">{p.metric.value}</p>
        <p className="text-sm text-muted">{p.metric.label}</p>
        <h3 className="mt-4 text-lg font-semibold leading-snug">
          <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-accent">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
          {p.tags.map((t) => (
            <li key={t} className="rounded-md bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent">
              {t}
            </li>
          ))}
        </ul>
        <div className="relative z-10 mt-5 flex items-center gap-4 text-sm font-medium">
          <Link href={`/projects/${p.slug}`} className="inline-flex items-center gap-1 text-accent hover:underline">
            Case study <ArrowIcon />
          </Link>
          {p.links.github && (
            <a href={p.links.github} className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
              <GitHubIcon className="h-4 w-4" /> Code<span className="sr-only"> for {p.title} on GitHub</span>
            </a>
          )}
          {p.links.demo && (
            <a href={p.links.demo} className="text-muted hover:text-fg">
              {p.links.demoLabel ?? "Live demo"}
              <span className="sr-only"> of {p.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
