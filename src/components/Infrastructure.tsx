import { Server } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { infrastructure } from "@/lib/content";

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading
          index="04"
          title="infrastructure"
          subtitle={infrastructure.heading}
        />
        <p className="-mt-6 mb-10 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {infrastructure.intro}
        </p>
      </ScrollReveal>

      <div className="grid gap-4 sm:grid-cols-2">
        {infrastructure.items.map((item, i) => (
          <ScrollReveal key={item.title} delay={i * 0.06}>
            <div className="card-surface h-full rounded-xl p-6">
              <div className="flex items-center gap-2.5">
                <span className="rounded-md bg-accent-2/10 p-2 text-accent-2">
                  <Server size={16} />
                </span>
                <h3 className="font-display font-semibold text-foreground">
                  {item.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
