import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ScrollReveal from "@/components/ScrollReveal";
import ToolsHub from "@/components/tools/ToolsHub";

export const metadata: Metadata = {
  title: "Tools",
};

export default function ToolsPage() {
  return (
    <main className="pt-24">
      <section className="relative mx-auto max-w-5xl px-6 py-28">
        <ScrollReveal>
          <SectionHeading
            index="01"
            title="tools"
            subtitle="Small utilities I actually reach for"
          />
          <p className="-mt-6 mb-4 max-w-2xl text-sm text-muted">
            Everything here runs entirely in your browser — nothing is sent to
            a server, nothing is logged. Curated, not comprehensive: these are
            the handful of small tools that still earn their keep even in a
            workflow where AI handles most of the rest.
          </p>
          <p className="mb-10 max-w-2xl text-sm text-muted">
            The omissions are the point. Network diagnostics and a Git
            repository scanner were both built for the desktop version of this
            toolbox and both left out here: one would let any visitor use this
            server to probe third-party hosts, the other only makes sense
            against a local filesystem. What a tool page leaves out is usually
            a better signal than what it includes.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <ToolsHub />
        </ScrollReveal>
      </section>
    </main>
  );
}
