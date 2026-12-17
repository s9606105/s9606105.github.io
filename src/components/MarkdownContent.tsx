import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

const components: Components = {
  h1: (props) => <h1 className="font-display mt-8 text-2xl font-semibold text-foreground" {...props} />,
  h2: (props) => <h2 className="font-display mt-8 text-xl font-semibold text-foreground" {...props} />,
  h3: (props) => <h3 className="font-display mt-6 text-lg font-semibold text-foreground" {...props} />,
  p: (props) => <p className="mt-4 leading-relaxed text-muted" {...props} />,
  a: (props) => <a className="text-accent hover:underline" {...props} />,
  ul: (props) => <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-muted" {...props} />,
  li: (props) => <li className="leading-relaxed" {...props} />,
  strong: (props) => <strong className="text-foreground" {...props} />,
  code: (props) => (
    <code className="rounded bg-background/60 px-1.5 py-0.5 font-mono text-sm text-accent-2" {...props} />
  ),
  pre: (props) => (
    <pre
      className="mt-4 overflow-x-auto rounded-md border border-border bg-background/60 p-4 font-mono text-sm text-accent-2"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-4 border-l-2 border-accent/40 pl-4 italic text-muted"
      {...props}
    />
  ),
  table: (props) => (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th className="border border-border px-3 py-2 text-left font-mono text-xs text-muted" {...props} />
  ),
  td: (props) => <td className="border border-border px-3 py-2 text-foreground" {...props} />,
};

export default function MarkdownContent({ children }: { children: string }) {
  return (
    <div>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
