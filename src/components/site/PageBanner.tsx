import heroImg from "@/assets/hero-farm-sunrise.jpg";

export function PageBanner({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
      />
      <div className="absolute inset-0 bg-sunrise-overlay" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24 lg:px-6">
        <h1 className="animate-rise text-4xl text-cream md:text-5xl">{title}</h1>
        {subtitle && <p className="animate-rise mt-3 max-w-2xl text-lg text-gold">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      {eyebrow && (
        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      )}
      <h2 className="text-3xl text-soil md:text-4xl">{title}</h2>
      {desc && <p className="mt-3 text-lg text-muted-foreground">{desc}</p>}
    </div>
  );
}
