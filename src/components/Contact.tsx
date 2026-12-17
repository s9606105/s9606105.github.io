import Link from "next/link";
import { FileText, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { contact } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading index="01" title="contact" subtitle={contact.heading} />
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <p className="max-w-2xl text-lg text-muted">{contact.body}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 font-mono text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            <Mail size={16} />
            email
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon size={16} />
            github
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon size={16} />
            linkedin
          </a>
          <Link
            href="/resume"
            className="flex items-center gap-2 rounded-md border border-border px-5 py-2.5 font-mono text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <FileText size={16} />
            resume
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
