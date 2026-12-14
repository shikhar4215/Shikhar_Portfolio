import { certifications, education, experience, profile } from "@/data/portfolio";
import Section from "./Section";
import Reveal from "./Reveal";
import { DownloadIcon } from "./Icons";

export default function Experience() {
  const timeline = [
    ...experience.map((e) => ({ kind: "Work", title: e.role, org: `${e.org} · ${e.place}`, period: e.period, points: e.points })),
    ...education.map((e) => ({ kind: "Education", title: e.degree, org: e.school, period: e.period, points: [] as string[] })),
  ];

  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked and studied">
      <ol className="relative border-l-2 border-line pl-8">
        {timeline.map((t, i) => (
          <li key={t.title} className="relative pb-10 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-4 border-bg bg-accent" />
            <Reveal delay={i * 60}>
              <p className="text-sm text-muted">
                <span className="font-semibold text-accent">{t.kind}</span> · {t.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{t.title}</h3>
              <p className="text-muted">{t.org}</p>
              {t.points.length > 0 && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                  {t.points.map((p) => (
                    <li key={p.slice(0, 24)}>{p}</li>
                  ))}
                </ul>
              )}
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-12 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold">Certifications</h3>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name} · {c.issuer}, {c.date}
              </li>
            ))}
          </ul>
        </div>
        <a
          href={profile.resume}
          download
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-on-accent transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <DownloadIcon /> Download resume (PDF)
        </a>
      </Reveal>
    </Section>
  );
}
