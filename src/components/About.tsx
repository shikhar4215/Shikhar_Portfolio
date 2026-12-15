import Image from "next/image";
import { about, profile, skills } from "@/data/portfolio";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  const initials = profile.name.split(" ").map((w) => w[0]).join("");
  return (
    <Section id="about" eyebrow="About" title="Root causes, then clear answers">
      <div className="grid gap-10 md:grid-cols-[220px_1fr]">
        <Reveal>
          {profile.photo ? (
            <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={440} height={440} priority={false} className="aspect-square w-44 rounded-2xl border border-line object-cover md:w-full" />
          ) : (
            <div
              role="img"
              aria-label={`${profile.name} monogram`}
              className="flex aspect-square w-44 items-center justify-center rounded-2xl bg-accent-soft text-5xl font-bold text-accent md:w-full"
            >
              {initials}
            </div>
          )}
        </Reveal>
        <Reveal delay={100}>
          <div className="space-y-4 text-lg leading-relaxed text-muted">
            {about.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
            <p className="text-base">{profile.workAuth}</p>
          </div>
        </Reveal>
      </div>

      <h3 className="mt-16 text-xl font-semibold">Skills</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 60}>
            <div className="h-full rounded-xl border border-line bg-surface p-5">
              <h4 className="font-semibold">{g.group}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-md bg-bg px-2.5 py-1 text-sm text-muted ring-1 ring-line">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
