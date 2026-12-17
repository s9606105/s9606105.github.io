import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import { visibleArticles as articles } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
};

export default function WritingPage() {
  return (
    <main className="pt-24">
      <section className="relative mx-auto max-w-5xl px-6 py-28">
        <ScrollReveal>
          <SectionHeading index="01" title="writing" subtitle="Long-form notes" />
        </ScrollReveal>

        {articles.length === 0 && (
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            Nothing published here yet. Finished write-ups will appear on this page.
          </p>
        )}

        <div className="flex flex-col gap-4">
          {articles.map((article, i) => (
            <ScrollReveal key={article.slug} delay={i * 0.06}>
              <Link
                href={`/writing/${article.slug}`}
                className="card-surface block rounded-xl p-6 transition-colors sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  {article.draft && (
                    <span className="rounded-full border border-accent-warn/40 bg-accent-warn/10 px-2.5 py-1 font-mono text-xs text-accent-warn">
                      DRAFT
                    </span>
                  )}
                  <span className="font-mono text-xs text-muted">{article.date}</span>
                  <div className="flex flex-wrap gap-2">
                    {article.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-border px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h2 className="font-display mt-4 text-xl font-semibold text-foreground sm:text-2xl">
                  {article.title}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {article.excerpt}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </main>
  );
}
