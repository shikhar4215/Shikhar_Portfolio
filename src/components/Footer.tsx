import { profile } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-muted sm:flex-row">
        <p>© {profile.name} · Built with Next.js, hosted on Vercel</p>
        <ul className="flex items-center gap-2">
          <li><a href={`mailto:${profile.email}`} aria-label="Email" className="block rounded-md p-2 hover:text-accent"><MailIcon /></a></li>
          <li><a href={profile.github} aria-label="GitHub" className="block rounded-md p-2 hover:text-accent"><GitHubIcon /></a></li>
          <li><a href={profile.linkedin} aria-label="LinkedIn" className="block rounded-md p-2 hover:text-accent"><LinkedInIcon /></a></li>
        </ul>
      </div>
    </footer>
  );
}
