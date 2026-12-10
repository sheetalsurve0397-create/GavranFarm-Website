import { createFileRoute, Link } from "@tanstack/react-router";
import { Egg, LogIn, Package, Syringe, Users } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ui } from "@/lib/content";
import { useT, type T } from "@/lib/i18n";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { EntryShell } from "@/components/agri/EntryShell";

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
        content: "See how farmers track egg production, feed stock and batches with the GavRan Farm app.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DemoPage,
});

const days: { mr: string; en: string; eggs: number }[] = [
  { mr: "सोम", en: "Mon", eggs: 118 },
  { mr: "मंगळ", en: "Tue", eggs: 126 },
  { mr: "बुध", en: "Wed", eggs: 121 },
  { mr: "गुरु", en: "Thu", eggs: 134 },
  { mr: "शुक्र", en: "Fri", eggs: 129 },
  { mr: "शनि", en: "Sat", eggs: 138 },
  { mr: "रवि", en: "Sun", eggs: 142 },
];

const feeds: { name: T; kg: number; capacity: number }[] = [
  { name: { mr: "मका भरडा", en: "Maize Mash" }, kg: 320, capacity: 500 },
  { name: { mr: "पिल्ले खाद्य", en: "Chick Starter" }, kg: 85, capacity: 200 },
  { name: { mr: "कॅल्शियम / शिंपले", en: "Calcium / Shell Grit" }, kg: 40, capacity: 60 },
];

const batches: { id: string; type: T; birds: number; age: T; status: T; tone: "ok" | "due" }[] = [
  { id: "B-101", type: { mr: "अंडी देणाऱ्या कोंबड्या", en: "Layer Hens" }, birds: 180, age: { mr: "24 आठवडे", en: "24 weeks" }, status: { mr: "निरोगी", en: "Healthy" }, tone: "ok" },
  { id: "B-102", type: { mr: "15 दिवसांची पिल्ले", en: "15-day Chicks" }, birds: 250, age: { mr: "15 दिवस", en: "15 days" }, status: { mr: "लसीकरण बाकी", en: "Vaccine due" }, tone: "due" },
  { id: "B-103", type: { mr: "1 महिन्याची पिल्ले", en: "1-month Chicks" }, birds: 140, age: { mr: "30 दिवस", en: "30 days" }, status: { mr: "निरोगी", en: "Healthy" }, tone: "ok" },
];

function DemoPage() {
  const t = useT();
  const [started, setStarted] = useState(false);
  const total = days.reduce((s, d) => s + d.eggs, 0);
  const stats = [
    { icon: Egg, label: { mr: "आजची अंडी", en: "Today's Eggs" }, value: "142" },
    { icon: Egg, label: { mr: "या आठवड्यात", en: "This Week" }, value: String(total) },
    { icon: Users, label: { mr: "एकूण पक्षी", en: "Total Birds" }, value: String(batches.reduce((s, b) => s + b.birds, 0)) },
    { icon: Package, label: { mr: "खाद्य साठा", en: "Feed Stock" }, value: `${feeds.reduce((s, f) => s + f.kg, 0)} kg` },
  ];

  if (!started) return <EntryShell title={t({mr:"मोफत इंटरॲक्टिव्ह डेमो",hi:"मुफ़्त इंटरैक्टिव डेमो",en:"Free interactive demo"})}>
    <Button size="xl" variant="farm" className="mt-6 w-full" onClick={()=>setStarted(true)}>{t({mr:"मोफत डेमो सुरू करा",hi:"मुफ़्त डेमो शुरू करें",en:"Start the free demo"})}<ArrowUpRight/></Button>
    <Button asChild variant="link" className="mt-3"><Link to="/auth">{t(ui.farmLogin)}</Link></Button>
  </EntryShell>;

  return (
    <section className="bg-grain py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-gold-foreground">
              {t({ mr: "डेमो डेटा", en: "Demo Data" })}
            </span>
            <h1 className="mt-3 text-3xl text-soil md:text-4xl">
              {t({ mr: "GavRan Farm स्मार्ट अ‍ॅप — डेमो डॅशबोर्ड", en: "GavRan Farm Smart App — Demo Dashboard" })}
            </h1>
            <p className="mt-2 text-muted-foreground">
              {t({
                mr: "अंडी उत्पादन, खाद्य साठा आणि बॅच व्यवस्थापन — एका नजरेत.",
                en: "Egg production, feed stock and batch management — at a glance.",
              })}
            </p>
          </div>
          <Button asChild variant="soil" size="xl">
            <Link to="/dashboard">
              <LogIn /> {t(ui.farmLogin)}
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label.en} className="rounded-3xl bg-card p-5 shadow-soft">
              <div className="flex size-11 items-center justify-center rounded-xl bg-field text-primary-foreground">
                <s.icon className="size-5" />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t(s.label)}</p>
              <p className="font-display text-3xl text-soil">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="text-xl text-soil">{t({ mr: "आठवड्याचे अंडी उत्पादन", en: "Weekly Egg Production" })}</h2>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={days.map((d) => ({ day: t(d), eggs: d.eggs }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--muted-foreground)" tickLine={false} axisLine={false} width={36} />
                  <Tooltip
                    cursor={{ fill: "var(--muted)" }}
                    contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }}
                  />
                  <Bar dataKey="eggs" name={t({ mr: "अंडी", en: "Eggs" })} fill="var(--gold)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="text-xl text-soil">{t({ mr: "खाद्य साठा", en: "Feed Stock" })}</h2>
            <div className="mt-5 space-y-5">
              {feeds.map((f) => {
                const pct = Math.round((f.kg / f.capacity) * 100);
                return (
                  <div key={f.name.en}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-semibold">{t(f.name)}</span>
                      <span className="text-muted-foreground">
                        {f.kg} / {f.capacity} kg
                      </span>
                    </div>
                    <Progress value={pct} className="h-2.5 bg-muted" />
                    {pct < 50 && (
                      <p className="mt-1 text-xs font-semibold text-soil">
                        {t({ mr: "लवकरच पुन्हा मागवा", en: "Reorder soon" })}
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
            <h2 className="text-xl text-soil">{t({ mr: "बॅच व्यवस्थापन", en: "Batch Management" })}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left">
              <thead className="bg-secondary/70 text-sm text-muted-foreground">
                <tr>
                  <th className="px-6 py-3 font-semibold">{t({ mr: "बॅच", en: "Batch" })}</th>
                  <th className="px-6 py-3 font-semibold">{t({ mr: "प्रकार", en: "Type" })}</th>
                  <th className="px-6 py-3 font-semibold">{t({ mr: "पक्षी", en: "Birds" })}</th>
                  <th className="px-6 py-3 font-semibold">{t({ mr: "वय", en: "Age" })}</th>
                  <th className="px-6 py-3 font-semibold">{t({ mr: "स्थिती", en: "Status" })}</th>
                </tr>
              </thead>
              <tbody>
                {batches.map((b) => (
                  <tr key={b.id} className="border-t border-border">
                    <td className="px-6 py-4 font-semibold text-soil">{b.id}</td>
                    <td className="px-6 py-4">{t(b.type)}</td>
                    <td className="px-6 py-4">{b.birds}</td>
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
