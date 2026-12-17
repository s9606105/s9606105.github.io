import { ShieldCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { securityPractices } from "@/lib/content";

export default function Security() {
  return (
    <section id="security" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading
          index="03"
          title="security"
          subtitle={securityPractices.heading}
        />
        <p className="-mt-6 mb-10 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {securityPractices.intro}
        </p>
      </ScrollReveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {securityPractices.items.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.06}>
            <div className="card-surface h-full rounded-xl p-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-accent/10 p-2 text-accent">
                  <ShieldCheck size={16} />
                </span>
                <h3 className="font-display font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.body}
              </p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
