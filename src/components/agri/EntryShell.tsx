import type { ReactNode } from "react";
import { useT } from "@/lib/i18n";
import { text } from "@/lib/agri-content";

export function EntryShell({ children, title }: { children: ReactNode; title: string }) {
  const t = useT();
  return (
    <section className="entry-section pb-14">
      <div className="bg-forest px-4 pb-28 pt-12 text-center text-forest-foreground">
        <img
          src="/gavranfarm-logo.jpg"
          alt="GavRan Farm"
          width="64"
          height="64"
          className="mx-auto size-16 rounded-full"
        />
        <p className="mt-3 font-semibold text-gold">GavRan Farm</p>
        <h1 className="mx-auto mt-3 max-w-xl text-3xl md:text-4xl">
          {t(
            text(
              "तुमच्या फार्मचा स्मार्ट हिशोब.",
              "आपके फार्म का स्मार्ट हिसाब।",
              "A smarter account of your farm.",
            ),
          )}
        </h1>
      </div>
      <div className="entry-card relative mx-auto -mt-16 w-[calc(100%-32px)] max-w-md rounded-3xl border border-border bg-card px-6 pb-7 pt-12 text-center text-card-foreground shadow-lift sm:px-8">
        <div className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-full border-4 border-card bg-card">
          <img
            src="/gavranfarm-logo.jpg"
            alt=""
            width="56"
            height="56"
            className="size-14 rounded-full"
          />
        </div>
        <h2 className="text-2xl text-primary">
          {t(text("तुमचा फार्म, तुमच्या हातात", "आपका फार्म, आपके हाथों में", "Your farm, in your hands"))}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">{title}</p>
        {children}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            text("पक्षी व्यवस्थापन", "पक्षी प्रबंधन", "Bird management"),
            text("अंडी व खाद्य", "अंडे और फ़ीड", "Eggs & feed"),
            text("पैशांचा हिशोब", "पैसों का हिसाब", "Money records"),
          ].map((item) => (
            <span
              key={item.en}
              className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
            >
              {t(item)}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
