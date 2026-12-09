import { ArrowRight, ArrowUpRight, Baby, Bird, CircleHelp, Egg, IndianRupee, LayoutDashboard, Package, Sprout, Timer, TrendingUp, Wallet } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { text } from '@/lib/agri-content';
import { useLang, useT } from '@/lib/i18n';
import hensPhoto from '@/assets/product-desi-hens.jpg';
import chicksPhoto from '@/assets/product-chicks-1day.jpg';
import eggsPhoto from '@/assets/product-desi-eggs.jpg';
import feedPhoto from '@/assets/service-feed-management.jpg';

const navigation = [
  { id: 'dashboard', icon: LayoutDashboard, label: text('डॅशबोर्ड', 'डैशबोर्ड', 'Dashboard') },
  { id: 'birds', icon: Bird, label: text('कोंबडी व्यवस्थापन', 'मुर्गी प्रबंधन', 'Bird management') },
  { id: 'eggs', icon: Egg, label: text('अंडी व इनक्युबेटर', 'अंडे व इनक्यूबेटर', 'Eggs & incubator') },
  { id: 'feed', icon: Package, label: text('खाद्य व्यवस्थापन', 'फ़ीड प्रबंधन', 'Feed management') },
  { id: 'accounts', icon: Wallet, label: text('हिशोब व रिपोर्ट', 'हिसाब व रिपोर्ट', 'Accounts & reports') },
  { id: 'help', icon: CircleHelp, label: text('मदत व समर्थन', 'मदद व समर्थन', 'Help & support') },
];

export function DashboardPreview() {
  const t = useT();
  const { lang } = useLang();
  const [active, setActive] = useState('dashboard');
  const [period, setPeriod] = useState<'current' | 'previous'>('current');
  const [selected, setSelected] = useState(6);
  const values =
    period === "current" ? [112, 124, 119, 132, 128, 141, 148] : [102, 110, 117, 115, 126, 132, 137];
  
  const labels = lang === 'en'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : lang === 'hi'
      ? ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि']
      : ['सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'];
  const activeItem = navigation.find((item) => item.id === active) ?? navigation[0];
  const stats = [
    { icon: Bird, label: text('एकूण कोंबड्या', 'कुल मुर्गियाँ', 'Total hens'), value: '250' },
    { icon: Egg, label: text('आजची अंडी', 'आज का अंडा उत्पादन', 'Today’s egg production'), value: '148' },
    { icon: Sprout, label: text('उबवणीसाठी अंडी', 'उबवणी के लिए अंडे', 'Eggs for hatching'), value: '120' },
    { icon: Timer, label: text('इनक्युबेटरमधील अंडी', 'इनक्यूबेटर में अंडे', 'Eggs in incubator'), value: '100' },
    { icon: Baby, label: text('उबवलेली पिल्ले', 'उबवले हुए चूज़े', 'Hatched chicks'), value: '90' },
    { icon: Package, label: text('खाद्याचा साठा', 'फ़ीड स्टॉक', 'Feed stock'), value: '75 kg' },
  ];
  const points = values.map((value, index) => ({
    x: 34 + index * 105,
    y: 166 - ((value - 90) / 70) * 132,
  }));
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');

  return <section id="dashboard" className="scroll-mt-20 agri-section bg-background">
    <RevealOnScroll className="agri-wrap">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="agri-kicker">{t(text('स्मार्ट फार्म मॅनेजमेंट', 'स्मार्ट फार्म मैनेजमेंट', 'SMART FARM MANAGEMENT'))}</p>
          <h2 className="agri-title mt-2">{t(text('Dashboard - आजची स्थिती', 'Dashboard - आज की स्थिति', 'Dashboard — today at a glance'))}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{t(text('रोजच्या उत्पादनापासून नफ्यापर्यंत — सर्व महत्त्वाच्या नोंदी एका सोप्या डॅशबोर्डवर.', 'रोज के उत्पादन से लाभ तक — सभी ज़रूरी रिकॉर्ड एक आसान डैशबोर्ड पर।', 'From daily production to profit — every important record on one simple dashboard.'))}</p>
        </div>
        <span className="rounded-full bg-secondary px-4 py-2 text-xs font-bold text-primary">{t(text('इंटरॲक्टिव्ह नमुना', 'इंटरैक्टिव नमूना', 'INTERACTIVE SAMPLE'))}</span>
      </div>

      <div className="dashboard-stage">
      <div className="dashboard-window overflow-hidden rounded-lg border border-border bg-card shadow-lift">
        <div className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true"><span className="size-2.5 rounded-full bg-muted-foreground/40" /><span className="size-2.5 rounded-full bg-gold/70" /><span className="size-2.5 rounded-full bg-primary/60" /></div>
          <span className="mx-auto text-xs font-semibold text-muted-foreground">GavRan Farm · Smart Tracker</span>
          <TrendingUp className="size-4 text-primary" />
        </div>
        <div className="grid md:grid-cols-[215px_1fr]">
          <aside className="overflow-x-auto bg-forest p-3 text-forest-foreground md:p-4">
            <div className="mb-4 hidden items-center gap-3 px-2 py-2 md:flex">
              <img src="/gavranfarm-logo.jpg" alt="" width="38" height="38" className="size-9 rounded-full" />
              <div><p className="text-sm font-bold">GavRan Farm</p><p className="text-xs text-forest-foreground/60">Smart Tracker</p></div>
            </div>
            <nav className="flex gap-2 md:flex-col" aria-label={t(text('डॅशबोर्ड विभाग', 'डैशबोर्ड अनुभाग', 'Dashboard sections'))}>
              {navigation.map((item) => <Button variant="ghost"
                key={item.id}
                type="button"
                aria-pressed={active === item.id}
                onClick={() => setActive(item.id)}
                className={`flex h-auto min-w-44 justify-start items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors md:w-full md:min-w-0 ${active === item.id ? 'bg-gold font-bold text-gold-foreground' : 'text-forest-foreground/75 hover:bg-forest-foreground/10 hover:text-forest-foreground'}`}
              ><item.icon className="size-4 shrink-0" />{t(item.label)}</Button>)}
            </nav>
          </aside>

          <div className="min-w-0 p-4 md:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div><p className="text-xs text-muted-foreground">{t(text('सध्याचा विभाग', 'वर्तमान अनुभाग', 'Current section'))}</p><h3 className="mt-1 text-xl text-primary">{activeItem ? t(activeItem.label) : ''}</h3></div>
              <span className="flex items-center gap-2 text-xs text-muted-foreground"><span className="size-2 rounded-full bg-primary" />{t(text('नमुना डेटा', 'नमूना डेटा', 'Sample data'))}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
              {stats.map((stat) => <article key={stat.label.en} className="card-lift-glow rounded-lg border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-2"><span className="flex size-9 items-center justify-center rounded border border-border text-primary"><stat.icon className="size-5" /></span><ArrowUpRight className="size-3.5 text-gold" /></div>
                <p className="mt-3 text-xs leading-snug text-muted-foreground">{t(stat.label)}</p>
                <p className="mt-1 text-2xl font-bold text-primary tabular-nums">{stat.value}</p>
              </article>)}
            </div>

            <div className="mt-5 grid gap-4 xl:grid-cols-[1.55fr_.75fr]">
              <div className="min-w-0 rounded-lg border border-border bg-background p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h4 className="font-bold text-primary">{t(text('अंडी उत्पादनाचा ट्रेंड', 'अंडा उत्पादन का रुझान', 'Egg production trend'))}</h4>
                  <select aria-label={t(text('उत्पादन आठवडा निवडा', 'उत्पादन सप्ताह चुनें', 'Select production week'))} value={period} onChange={(event) => { setPeriod(event.target.value === 'current' ? 'current' : 'previous'); setSelected(6); }} className="rounded-md border border-border bg-card px-2 py-1 text-xs text-primary">
                    <option value="current">{t(text('हा आठवडा', 'यह सप्ताह', 'This week'))}</option>
                    <option value="previous">{t(text('मागील आठवडा', 'पिछला सप्ताह', 'Last week'))}</option>
                  </select>
                </div>
                <svg viewBox="0 0 700 190" className="mt-3 h-44 w-full" role="img" aria-label={t(text('आठवड्याच्या अंडी उत्पादनाचा रेषा आलेख', 'साप्ताहिक अंडा उत्पादन रेखा चार्ट', 'Weekly egg production line chart'))}>
                  {[34, 78, 122, 166].map((y) => <line key={y} x1="28" x2="672" y1={y} y2={y} stroke="var(--border)" strokeDasharray="4 4" />)}
                  <path d={path} fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
{points.map((point, index) => <g key={labels[index]} onClick={() => setSelected(index)} className="cursor-pointer">
  <circle cx={point.x} cy={point.y} r={selected === index ? 7 : 5} fill={selected === index ? 'var(--gold)' : 'var(--primary)'} />
  <text x={point.x} y="185" textAnchor="middle" className="fill-muted-foreground text-xs">{labels[index]}</text>
</g>)}
</svg>
<p className="mt-2 text-xs text-muted-foreground">{labels[selected]}: <strong className="text-primary">{values[selected]} {t(text('अंडी', 'अंडे', 'eggs'))}</strong></p>
</div>
  <div className="rounded-lg bg-forest p-5 text-forest-foreground">
                <div className="flex items-center gap-2"><IndianRupee className="size-5 text-gold" /><h4 className="font-bold">{t(text('आजचा आर्थिक हिशोब', 'आज का वित्तीय हिसाब', 'Today’s financial summary'))}</h4></div>
                <div className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-3 text-forest-foreground/75"><span>{t(text('आजची विक्री', 'आज की आय', 'Today’s income'))}</span><span>₹ 1,850</span></div>
                  <div className="flex justify-between gap-3 text-forest-foreground/75"><span>{t(text('आजचा खर्च', 'आज का खर्च', 'Today’s expenses'))}</span><span>₹ 850</span></div>
                </div>
                <div className="mt-5 rounded-lg border border-gold/40 bg-forest-foreground/5 p-4">
                  <p className="text-sm text-gold">{t(text('आजचा नफा', 'आज का लाभ', 'Today’s profit'))}</p>
                  <p className="mt-1 text-3xl font-bold text-gold">₹ 1,000</p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-forest-foreground/55">{t(text('हे केवळ नमुना आकडे आहेत; प्रत्यक्ष नफ्याची हमी नाही.', 'ये केवल नमूना आंकड़े हैं; वास्तविक लाभ की गारंटी नहीं।', 'Illustrative figures only; actual profit is not guaranteed.'))}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-base" aria-hidden="true" />
      </div>

    </RevealOnScroll>

  </section>;
}

export function ServiceCards() {
  const t = useT();
  const services = [
    { icon: Bird, image: hensPhoto, title: text('कोंबडी व पक्षी व्यवस्थापन', 'मुर्गी व पक्षी प्रबंधन', 'Hen & bird management'), desc: text('बॅच, वय, संख्या आणि आरोग्याची एकत्र नोंद.', 'बैच, उम्र, संख्या और स्वास्थ्य का एकत्र रिकॉर्ड।', 'Batches, age, bird counts and health records together.') },
    { icon: Egg, image: chicksPhoto, title: text('अंडी व इनक्युबेटर व्यवस्थापन', 'अंडे व इनक्यूबेटर प्रबंधन', 'Egg & incubator management'), desc: text('दैनिक उत्पादन, उबवणी आणि पिल्लांची स्पष्ट माहिती.', 'दैनिक उत्पादन, हैचिंग और चूज़ों की स्पष्ट जानकारी।', 'Clear records for daily production, hatching and chicks.') },
    { icon: Package, image: feedPhoto, title: text('खाद्य व औषध व्यवस्थापन', 'फ़ीड व दवा प्रबंधन', 'Feed & medicine management'), desc: text('साठा, वापर आणि लसीकरणाच्या आठवणी एका ठिकाणी.', 'स्टॉक, उपयोग और टीकाकरण की यादें एक जगह।', 'Stock, usage and vaccination reminders in one place.') },
    { icon: Wallet, image: eggsPhoto, title: text('हिशोब व नफा-तोटा', 'हिसाब व लाभ-हानि', 'Accounts & profit-loss'), desc: text('विक्री, खर्च आणि बाकी रकमेचा सोपा हिशोब.', 'बिक्री, खर्च और बाकी राशि का आसान हिसाब।', 'Simple records for sales, expenses and outstanding dues.') },
  ];

  return <section className="agri-section border-y border-border bg-secondary/35">
    <RevealOnScroll className="agri-wrap">
      <div className="mx-auto mb-9 max-w-2xl text-center">
        <p className="agri-kicker">{t(text('एक ॲप. संपूर्ण फार्म.', 'एक ऐप. पूरा फार्म.', 'ONE APP. YOUR WHOLE FARM.'))}</p>
        <h2 className="agri-title mt-2">{t(text('आमच्या सेवा', 'हमारी सेवाएं', 'Our services'))}</h2>
        <p className="mt-3 text-muted-foreground">{t(text('गावरान फार्मच्या रोजच्या गरजांसाठी सोपे आणि उपयोगी मराठी साधन.', 'देशी फार्म की रोज़ की ज़रूरतों के लिए आसान और उपयोगी साधन।', 'Simple, useful tools for the everyday needs of a desi farm.'))}</p>
      </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => <a key={service.title.en} href="#dashboard" className="card-lift-glow group overflow-hidden rounded-lg border border-border bg-card shadow-soft" aria-label={`${t(service.title)} — ${t(text('डेमो पहा', 'डेमो देखें', 'view demo'))}`}>
          <div className="relative overflow-hidden">
            <img src={service.image} alt={t(service.title)} loading="lazy" className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute bottom-3 left-3 flex size-10 items-center justify-center rounded-full bg-card text-primary shadow-soft"><service.icon className="size-5" /></span>
          </div>
          <div className="p-5">
            <h3 className="min-h-14 text-lg leading-snug text-primary">{t(service.title)}</h3>
            <p className="mt-2 min-h-16 text-sm leading-relaxed text-muted-foreground">{t(service.desc)}</p>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="text-sm font-semibold text-primary">{t(text('डेमोमध्ये पहा', 'डेमो में देखें', 'Explore the demo'))}</span>
              <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1"><ArrowRight className="size-4" /></span>
            </div>
          </div>
        </a>)}
      </div>
    </RevealOnScroll>
  </section>;
}
