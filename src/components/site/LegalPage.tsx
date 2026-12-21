import { PageBanner } from "./PageBanner";
import { useT, type T } from "@/lib/i18n";
import type { LegalSection } from "@/lib/legal-content";
export function LegalPage({ title, sections }: { title: T; sections: LegalSection[] }) {
  const t = useT();
  return (
    <>
      <PageBanner
        title={t(title)}
        subtitle={t({
          mr: "शेवटचे अद्यतन: १० डिसेंबर २०२६",
          hi: "अंतिम अपडेट: 10 दिसंबर 2026",
          en: "Last updated: 10 December 2026",
        })}
      />
      <div className="mx-auto max-w-3xl space-y-9 px-4 py-14">
        {sections.map((section) => (
          <section key={section.title.en}>
            <h2 className="text-2xl text-primary">{t(section.title)}</h2>
            <p className="mt-3 text-lg leading-relaxed">{t(section.body)}</p>
            {section.link && (
              <a
                className="mt-2 inline-block text-primary underline"
                href={section.link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {section.link.label}
              </a>
            )}
          </section>
        ))}
      </div>
    </>
  );
}
