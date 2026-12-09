import { HeartHandshake, Leaf, ShieldCheck, Sun } from "lucide-react";
import { features } from "@/lib/content";
import { useT } from "@/lib/i18n";

const icons = { leaf: Leaf, shield: ShieldCheck, sun: Sun, heart: HeartHandshake };

export function Features() {
  const t = useT();
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((f) => {
        const Icon = icons[f.icon];
        return (
          <div
            key={f.icon}
            className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft transition-transform hover:-translate-y-1"
          >
            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-2xl bg-field text-primary-foreground shadow-soft">
              <Icon className="size-8" />
            </div>
            <h3 className="text-xl text-soil">{t(f.title)}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{t(f.desc)}</p>
          </div>
        );
      })}
    </div>
  );
}
