// PARKED: this folder is prefixed with "_", so Next does not route it.
// `output: "export"` refuses a dynamic route with zero static params, and no
// article is published yet. When the first one is (draft: false), move this
// folder back to `src/app/writing/[slug]` and swap the `Props` type below for
// `PageProps<"/writing/[slug]">` if you prefer the generated one.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MarkdownContent from "@/components/MarkdownContent";
import { visibleArticles as articles } from "@/lib/writing";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata(
  props: Props
): Promise<Metadata> {
  const { slug } = await props.params;
  const article = articles.find((a) => a.slug === slug);
  return { title: article?.title ?? "Writing" };
}

export default async function ArticlePage(props: Props) {
  const { slug } = await props.params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main className="pt-24">
      <article className="relative mx-auto max-w-3xl px-6 py-28">
        <Link
          href="/writing"
          className="flex items-center gap-1.5 font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft size={14} />
          back to writing
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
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

        <h1 className="font-display mt-4 text-3xl font-semibold text-foreground sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-8">
          <MarkdownContent>{article.body}</MarkdownContent>
        </div>
      </article>
    </main>
  );
}
