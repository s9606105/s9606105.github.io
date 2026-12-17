import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { leadership, profile } from "@/lib/content";
import { Users } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading index="01" title="about" />
      </ScrollReveal>

      <div className="grid gap-12 sm:grid-cols-5">
        <ScrollReveal className="sm:col-span-3">
          <p className="text-lg leading-relaxed text-foreground">
            {profile.summary}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="sm:col-span-2">
          <div className="card-surface rounded-xl p-6">
            <div className="flex items-center gap-2 text-accent">
              <Users size={18} />
              <h3 className="font-display text-lg font-semibold text-foreground">
                {leadership.heading}
              </h3>
            </div>
            <div className="mt-4 flex flex-col gap-4">
              {leadership.body.map((paragraph, i) => (
                <p key={i} className="text-sm leading-relaxed text-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
