import { Cpu, Database, Network, Shield, Terminal, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import ScrollReveal from "./ScrollReveal";
import { stack, type StackCategory } from "@/lib/content";

const iconMap: Record<StackCategory["icon"], LucideIcon> = {
  network: Network,
  cpu: Cpu,
  database: Database,
  spark: Zap,
  terminal: Terminal,
  shield: Shield,
};

export default function Stack() {
  return (
    <section id="stack" className="relative mx-auto max-w-5xl px-6 py-28">
      <ScrollReveal>
        <SectionHeading index="02" title="stack" subtitle="What I build with" />
      </ScrollReveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stack.map((group, i) => {
          const Icon = iconMap[group.icon];
          return (
            <ScrollReveal key={group.category} delay={i * 0.06}>
              <div className="card-surface group h-full rounded-xl p-6 transition-colors">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md bg-accent/10 p-2 text-accent transition-colors group-hover:bg-accent/20">
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-semibold text-foreground">
                    {group.category}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item.name}>
                      <p className="font-mono text-sm text-foreground">
                        {item.name}
                      </p>
                      <p className="text-sm text-muted">{item.note}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}
