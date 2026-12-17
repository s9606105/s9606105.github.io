import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import DecisionMatrix from "./DecisionMatrix";
import Link from "next/link";
import { work, workSections } from "@/lib/content";

function CaseStudyField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-background/40 p-4">
      <p className="font-mono text-xs font-semibold uppercase tracking-wide text-accent">
        {label}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed text-foreground">{value}</p>
    </div>
  );
}

export default function Work() {
  let revealIndex = 0;
  return (
    <section id="work" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading index="01" title="work" subtitle="Work & services" />
      </ScrollReveal>

      <div className="flex flex-col gap-14">
        {workSections.map((section) => {
          // Cards with a case study are full width; keep them first so the
          // half-width cards that follow pair up instead of leaving a gap.
          const items = work
            .filter((w) => w.category === section.id && w.featured)
            .sort((a, b) => Number(Boolean(b.caseStudy)) - Number(Boolean(a.caseStudy)));
          if (items.length === 0) return null;
          return (
            <div key={section.id}>
              <ScrollReveal>
                <h3 className="font-mono text-sm uppercase tracking-widest text-accent-2">
                  {section.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{section.blurb}</p>
              </ScrollReveal>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {items.map((item) => {
                  const spanFull =
                    item.hasMatrix || Boolean(item.caseStudy) || Boolean(item.facts);
                  return (
                    <ScrollReveal
                      key={item.title}
                      delay={(revealIndex++ % 4) * 0.08}
                      className={spanFull ? "sm:col-span-2" : undefined}
                    >
                      <article className="card-surface flex h-full flex-col rounded-xl p-6 sm:p-8">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">
                            {item.tag}
                          </span>
                          {item.period && (
                            <span className="font-mono text-xs text-muted">
                              {item.period}
                            </span>
                          )}
                          <div className="flex flex-wrap gap-2">
                            {item.stackTags.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <h4 className="font-display mt-4 text-xl font-semibold text-foreground sm:text-2xl">
                          {item.title}
                        </h4>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                          {item.description}
                        </p>
                        {item.facts && (
                          <dl className="mt-5 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[7rem_1fr]">
                            {item.facts.map((f) => (
                              <div key={f.label} className="contents">
                                <dt className="font-mono text-xs uppercase tracking-wide text-accent">
                                  {f.label}
                                </dt>
                                <dd className="leading-relaxed text-muted">{f.value}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                        {item.hasMatrix && <DecisionMatrix />}
                        {item.caseStudy && (
                          <div className="mt-6 grid gap-3 sm:grid-cols-2">
                            <CaseStudyField label="Problem" value={item.caseStudy.problem} />
                            <CaseStudyField label="Constraints" value={item.caseStudy.constraints} />
                            <CaseStudyField label="Decision" value={item.caseStudy.decision} />
                            <CaseStudyField label="Result" value={item.caseStudy.result} />
                          </div>
                        )}
                        {(item.url || item.repo) && (
                          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                            {item.url && (
                              // Paths on this site (chem lab) open in place as
                              // a "demo"; only real external sites get a new
                              // tab and the "visit site" wording.
                              <a
                                href={item.url}
                                {...(item.url.startsWith("/")
                                  ? {}
                                  : { target: "_blank", rel: "noopener noreferrer" })}
                                className="inline-flex w-fit items-center gap-1.5 font-mono text-sm text-accent hover:underline"
                              >
                                {item.url.startsWith("/") ? "open live demo" : "visit site"}
                                {!item.url.startsWith("/") && <ExternalLink size={14} />}
                              </a>
                            )}
                            {item.repo && (
                              <a
                                href={item.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit items-center gap-1.5 font-mono text-sm text-accent hover:underline"
                              >
                                source on GitHub
                                <ExternalLink size={14} />
                              </a>
                            )}
                          </div>
                        )}
                      </article>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-12 font-mono text-sm text-muted">
        Every project, with dates and links, is on the{" "}
        <Link href="/resume" className="text-accent hover:underline">
          resume page
        </Link>
        .
      </p>
    </section>
  );
}
