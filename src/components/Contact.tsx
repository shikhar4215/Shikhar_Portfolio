import { profile } from "@/data/portfolio";
import Section from "./Section";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Contact() {
  const links = [
    { href: `mailto:${profile.email}`, label: profile.email, icon: <MailIcon /> },
    { href: profile.github, label: "github.com/shikhar4215", icon: <GitHubIcon /> },
    { href: profile.linkedin, label: "linkedin.com/in/ssh24", icon: <LinkedInIcon /> },
  ];
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk about your data">
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-muted">
            I&apos;m looking for data analyst roles and internships. Send a message, or reach me directly.
          </p>
          <ul className="mt-6 space-y-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex items-center gap-3 text-fg hover:text-accent">
                  <span className="text-accent">{l.icon}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
