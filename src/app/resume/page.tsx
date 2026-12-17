import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import PrintButton from "@/components/PrintButton";
import {
  contact,
  infrastructure,
  leadership,
  profile,
  securityPractices,
  stack,
  stats,
  work,
  workSections,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "One-page resume for Ting — Architect / Senior Software Engineer working on RAG, local LLMs, vector search, and multi-tenant platforms.",
};

export default function ResumePage() {
  return (
    <main className="pt-24 print:pt-0">
      <div className="mx-auto max-w-3xl px-6 py-16 print:max-w-none print:px-0 print:py-0">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <p className="max-w-md text-sm text-muted">
            This page is print-optimized — use the button to save it as a PDF
            you can attach to an application.
          </p>
          <PrintButton />
        </div>

        <article className="resume-sheet">
          <header className="border-b border-border pb-6">
            <h1 className="font-display text-4xl font-semibold text-foreground">
              {profile.name}
            </h1>
            <p className="mt-1 text-lg text-muted">{profile.role}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-1.5 hover:text-accent"
              >
                <Mail size={13} />
                {contact.email}
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent"
              >
                <GithubIcon size={13} />
                {contact.github.replace("https://", "")}
              </a>
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-accent"
              >
                <LinkedinIcon size={13} />
                LinkedIn
              </a>
            </div>
          </header>

          <Section title="Profile">
            <p className="text-sm leading-relaxed text-muted">
              {profile.summary}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {stats
                .filter((s) => !/TODO[:：]?/.test(s.value))
                .map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-lg font-semibold text-foreground">
                      {s.value}
                    </p>
                    <p className="font-mono text-xs text-muted">{s.label}</p>
                  </div>
                ))}
            </div>
          </Section>

          {workSections.map((section) => {
            const items = work.filter((w) => w.category === section.id);
            if (items.length === 0) return null;
            return (
              <Section key={section.id} title={section.title}>
                <div className="flex flex-col gap-5">
                  {items.map((item) => (
                    <div key={item.title} className="break-inside-avoid">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="font-display font-semibold text-foreground">
                          {item.title}
                        </h3>
                        <span className="font-mono text-xs text-accent">
                          {item.tag}
                        </span>
                        {item.period && (
                          <span className="font-mono text-xs text-muted">
                            {item.period}
                          </span>
                        )}
                        {item.url && (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-muted hover:text-accent"
                          >
                            {item.url.replace("https://", "").replace(/\/$/, "")}
                          </a>
                        )}
                        {item.repo && (
                          <a
                            href={item.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-xs text-muted hover:text-accent"
                          >
                            {item.repo.replace("https://", "")}
                          </a>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                      {item.facts?.map((f) => (
                        <p
                          key={f.label}
                          className="mt-1.5 text-sm leading-relaxed text-muted"
                        >
                          <span className="font-mono text-xs uppercase text-accent">
                            {f.label}{" "}
                          </span>
                          {f.value}
                        </p>
                      ))}
                      {item.caseStudy && verifiedResult(item.caseStudy.result) && (
                        <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                          <span className="font-mono text-xs text-accent">
                            RESULT{" "}
                          </span>
                          {verifiedResult(item.caseStudy.result)}
                        </p>
                      )}
                      <p className="mt-1.5 font-mono text-xs text-muted">
                        {item.stackTags.join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </Section>
            );
          })}

          <Section title="Leadership">
            <div className="flex flex-col gap-3">
              {leadership.body.map((p, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </Section>

          <Section title="Security practice">
            <ul className="flex flex-col gap-2">
              {securityPractices.items.map((item) => (
                <li key={item.title} className="text-sm leading-relaxed text-muted">
                  <span className="text-foreground">{item.title}</span> —{" "}
                  {item.body}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Self-hosted infrastructure">
            <ul className="flex flex-col gap-2">
              {infrastructure.items.map((item) => (
                <li key={item.title} className="text-sm leading-relaxed text-muted">
                  <span className="text-foreground">{item.title}</span> —{" "}
                  {item.body}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Technical skills">
            <div className="flex flex-col gap-2">
              {stack.map((group) => (
                <p key={group.category} className="text-sm text-muted">
                  <span className="font-mono text-xs uppercase tracking-wide text-accent">
                    {group.category}
                  </span>
                  {"  "}
                  {group.items.map((i) => i.name).join(" · ")}
                </p>
              ))}
            </div>
          </Section>
        </article>
      </div>
    </main>
  );
}

/**
 * Returns only the verified part of a case-study result, dropping any
 * "TODO: ..." reminder that follows it. Those reminders are deliberately
 * visible on the site (they prompt Ting to fill in real numbers), but this
 * page gets printed and attached to job applications — a placeholder must
 * never make it into that PDF. Returns "" when nothing verified remains,
 * so the caller can skip the line entirely.
 */
function verifiedResult(result: string): string {
  return result.split(/TODO[:：]/)[0].trim();
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 break-inside-avoid">
      <h2 className="font-mono text-xs uppercase tracking-widest text-accent">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}
