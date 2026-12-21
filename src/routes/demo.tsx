import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Egg, Package, Syringe, Users } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { EntryShell } from "@/components/agri/EntryShell";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { type T, useT } from "@/lib/i18n";
import { OG_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "डेमो डॅशबोर्ड | GavRan Farm Smart App Demo" },
      {
        name: "description",
        content: "GavRan Farm स्मार्ट अ‍ॅप डेमो: अंडी उत्पादन, खाद्य साठा आणि बॅच व्यवस्थापन एका डॅशबोर्डवर.",
      },
      { property: "og:title", content: "GavRan Farm Smart App — Demo Dashboard" },
      {
        property: "og:description",
        content:
          "See how farmers track egg production, feed stock and batches with the GavRan Farm app.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/demo` },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/demo` }],
  }),
  component: DemoPage,
});

const days: { mr: string; hi: string; en: string; eggs: number }[] = [
  { mr: "सोम", hi: "सोम", en: "Mon", eggs: 118 },
  { mr: "मंगळ", hi: "मंगल", en: "Tue", eggs: 126 },
  { mr: "बुध", hi: "बुध", en: "Wed", eggs: 121 },
  { mr: "गुरु", hi: "गुरु", en: "Thu", eggs: 134 },
  { mr: "शुक्र", hi: "शुक्र", en: "Fri", eggs: 129 },
  { mr: "शनि", hi: "शनि", en: "Sat", eggs: 138 },
  { mr: "रवि", hi: "रवि", en: "Sun", eggs: 142 },
];

const feeds: { name: T; kg: number; capacity: number }[] = [
  { name: { mr: "मका भरडा", hi: "मक्का दलिया", en: "Maize Mash" }, kg: 320, capacity: 500 },
  { name: { mr: "पिल्ले खाद्य", hi: "चूज़ा फ़ीड", en: "Chick Starter" }, kg: 85, capacity: 200 },
  {
    name: { mr: "कॅल्शियम / शिंपले", hi: "कैल्शियम / शेल ग्रिट", en: "Calcium / Shell Grit" },
    kg: 40,
    capacity: 60,
  },
];

const batches: { id: string; type: T; birds: number; age: T; status: T; tone: "ok" | "due" }[] = [
  {
    id: "B-101",
    type: { mr: "अंडी देणाऱ्या कोंबड्या", hi: "अंडे देने वाली मुर्गियाँ", en: "Layer Hens" },
    birds: 180,
    age: { mr: "24 आठवडे", hi: "24 सप्ताह", en: "24 weeks" },
    status: { mr: "निरोगी", hi: "स्वस्थ", en: "Healthy" },
    tone: "ok",
  },
  {
    id: "B-102",
    type: { mr: "15 दिवसांची पिल्ले", hi: "15 दिन के चूज़े", en: "15-day Chicks" },
    birds: 250,
    age: { mr: "15 दिवस", hi: "15 दिन", en: "15 days" },
    status: { mr: "लसीकरण बाकी", hi: "टीकाकरण बाकी", en: "Vaccine due" },
    tone: "due",
  },
  {
    id: "B-103",
    type: { mr: "1 महिन्याची पिल्ले", hi: "1 महीने के चूज़े", en: "1-month Chicks" },
    birds: 140,
    age: { mr: "30 दिवस", hi: "30 दिन", en: "30 days" },
    status: { mr: "निरोगी", hi: "स्वस्थ", en: "Healthy" },
    tone: "ok",
  },
];

function DemoPage() {
  const t = useT();
  const [started, setStarted] = useState(false);
  const total = days.reduce((s, d) => s + d.eggs, 0);
  const stats = [
    { icon: Egg, label: { mr: "आजची अंडी", hi: "आज के अंडे", en: "Today's Eggs" }, value: "142" },
    {
      icon: Egg,
      label: { mr: "या आठवड्यात", hi: "इस सप्ताह", en: "This Week" },
      value: String(total),
    },
    {
      icon: Users,
      label: { mr: "एकूण पक्षी", hi: "कुल पक्षी", en: "Total Birds" },
      value: String(batches.reduce((s, b) => s + b.birds, 0)),
    },
    {
      icon: Package,
      label: { mr: "खाद्य साठा", hi: "फ़ीड स्टॉक", en: "Feed Stock" },
      value: `${feeds.reduce((s, f) => s + f.kg, 0)} kg`,
    },
  ];

  if (!started)
    return (
      <EntryShell
        title={t({
          mr: "मोफत इंटरॲक्टिव्ह डेमो",
          hi: "मुफ़्त इंटरैक्टिव डेमो",
          en: "Free interactive demo",
        })}
      >
        <Button size="xl" variant="farm" className="mt-6 w-full" onClick={() => setStarted(true)}>
          {t({ mr: "मोफत डेमो सुरू करा", hi: "मुफ़्त डेमो शुरू करें", en: "Start the free demo" })}
          <ArrowUpRight />
        </Button>
      </EntryShell>
    );

  return (
    <section className="bg-grain py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
              {t({ mr: "डेमो डेटा", hi: "डेमो डेटा", en: "Demo Data" })}
            </span>
            <h1 className="mt-3 text-3xl text-soil md:text-4xl">
              {t({
                mr: "GavRan Farm स्मार्ट अ‍ॅप — डेमो डॅशबोर्ड",
                hi: "GavRan Farm स्मार्ट ऐप — डेमो डैशबोर्ड",
                en: "GavRan Farm Smart App — Demo Dashboard",
              })}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {t({
                mr: "अंडी उत्पादन, खाद्य साठा आणि बॅच व्यवस्थापन — एका नजरेत.",
                hi: "अंडा उत्पादन, फ़ीड स्टॉक और बैच प्रबंधन — एक नज़र में।",
                en: "Egg production, feed stock and batch management — at a glance.",
              })}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label.en} className="rounded-3xl bg-card p-5 shadow-soft">
              <div className="flex size-11 items-center justify-center rounded-xl bg-field text-primary-foreground">
                <s.icon className="size-5" />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t(s.label)}</p>
              <p className="font-display text-3xl text-soil tabular-nums">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="text-xl text-soil">
              {t({
                mr: "आठवड्याचे अंडी उत्पादन",
                hi: "साप्ताहिक अंडा उत्पादन",
                en: "Weekly Egg Production",
              })}
            </h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={days.map((d) => ({ day: t(d), eggs: d.eggs }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="day"
                    stroke="var(--muted-foreground)"
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="var(--muted-foreground)"
                    tickLine={false}
                    axisLine={false}
                    width={36}
                  />
                  <Tooltip
                    cursor={{ fill: "var(--muted)" }}
                    contentStyle={{
                      background: "var(--card)",
                      border: "1px solid var(--border)",
                      borderRadius: 12,
                    }}
                  />
                  <Bar
                    dataKey="eggs"
                    name={t({ mr: "अंडी", hi: "अंडे", en: "Eggs" })}
                    fill="var(--gold)"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="text-xl text-soil">
              {t({ mr: "खाद्य साठा", hi: "फ़ीड स्टॉक", en: "Feed Stock" })}
            </h2>
            <div className="mt-5 space-y-5">
              {feeds.map((f) => {
                const pct = Math.round((f.kg / f.capacity) * 100);
                return (
                  <div key={f.name.en}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-semibold">{t(f.name)}</span>
                      <span className="text-muted-foreground tabular-nums">
                        {f.kg} / {f.capacity} kg
                      </span>
                    </div>
                    <Progress value={pct} className="h-2.5 bg-muted" />
                    {pct < 50 && (
                      <p className="mt-1 text-xs font-semibold text-soil">
                        {t({
                          mr: "लवकरच पुन्हा मागवा",
                          hi: "जल्द फिर से मंगवाएं",
                          en: "Reorder soon",
                        })}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-card shadow-soft">
          <div className="flex items-center gap-2 p-6 pb-3">
            <Syringe className="size-5 text-primary" />
            <h2 className="text-xl text-soil">
              {t({ mr: "बॅच व्यवस्थापन", hi: "बैच प्रबंधन", en: "Batch Management" })}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-secondary/70 text-sm text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-semibold">
                    {t({ mr: "बॅच", hi: "बैच", en: "Batch" })}
                  </th>
                  <th className="px-6 py-3 font-semibold">
                    {t({ mr: "प्रकार", hi: "प्रकार", en: "Type" })}
                  </th>
                  <th className="px-6 py-3 font-semibold">
                    {t({ mr: "पक्षी", hi: "पक्षी", en: "Birds" })}
                  </th>
                  <th className="px-6 py-3 font-semibold">
                    {t({ mr: "वय", hi: "उम्र", en: "Age" })}
                  </th>
                  <th className="px-6 py-3 font-semibold">
                    {t({ mr: "स्थिती", hi: "स्थिति", en: "Status" })}
                  </th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id} className="border-t border-border">
                    <td className="px-6 py-4 font-semibold text-soil">{b.id}</td>
                    <td className="px-6 py-4">{t(b.type)}</td>
                    <td className="px-6 py-4 tabular-nums">{b.birds}</td>
                    <td className="px-6 py-4">{t(b.age)}</td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          b.tone === "ok"
                            ? "rounded-full bg-primary/15 px-3 py-1 text-sm font-semibold text-primary"
                            : "rounded-full bg-gold/30 px-3 py-1 text-sm font-semibold text-soil"
                        }
                      >
                        {t(b.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
