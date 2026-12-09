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

  return <section id="dashboard" className="scroll-mt-20 agri-section bg-[#FAF7F2]">
    <RevealOnScroll className="agri-wrap">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="agri-kicker">{t(text('स्मार्ट फार्म मॅनेजमेंट', 'स्मार्ट फार्म मैनेजमेंट', 'SMART FARM MANAGEMENT'))}</p>
          <h2 className="agri-title mt-1.5">{t(text('Dashboard - आजची स्थिती', 'Dashboard - आज की स्थिति', 'Dashboard — today at a glance'))}</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">{t(text('रोजच्या उत्पादनापासून नफ्यापर्यंत — सर्व महत्त्वाच्या नोंदी एका सोप्या टॅबलेट डॅशबोर्डवर.', 'रोज के उत्पादन से लाभ तक — सभी ज़रूरी रिकॉर्ड एक आसान टैबलेट डैशबोर्ड पर।', 'From daily production to profit — every key record inside one compact tablet dashboard.'))}</p>
        </div>
        <span className="rounded-full border border-[#E5DEC9] bg-card px-3.5 py-1.5 text-xs font-bold text-primary shadow-soft">{t(text('इंटरॲक्टिव्ह टॅबलेट व्ह्यू', 'इंटरैक्टिव टैबलेट व्यू', 'INTERACTIVE TABLET VIEW'))}</span>
      </div>

      {/* Sleek Tablet Device Mockup */}
      <div className="mx-auto max-w-5xl rounded-[28px] border border-slate-700/80 bg-[#182124] px-2.5 pt-2.5 pb-3 shadow-[0_26px_60px_-16px_rgba(12,30,23,0.48)] ring-1 ring-gold/25 sm:rounded-[34px] sm:px-3.5 sm:pt-3 sm:pb-3.5">
        {/* Top Tablet Camera Bezel */}
        <div className="mb-2 flex items-center justify-center gap-2" aria-hidden="true">
          <span className="h-1 w-8 rounded-full bg-slate-700/80" />
          <span className="flex size-2.5 items-center justify-center rounded-full bg-slate-900 ring-1 ring-slate-600/80">
            <span className="size-1 rounded-full bg-emerald-400/50" />
          </span>
          <span className="h-1 w-8 rounded-full bg-slate-700/80" />
        </div>

        {/* Tablet Screen Viewport (max-h 420px mobile / 480px desktop) */}
        <div className="flex h-[420px] max-h-[420px] flex-col overflow-hidden rounded-[18px] border border-slate-700/60 bg-card md:h-[480px] md:max-h-[480px]">
          {/* App Top Bar inside Tablet */}
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border bg-muted/80 px-3 py-1.5 sm:px-4 sm:py-2">
            <div className="flex items-center gap-2">
              <img src="/gavranfarm-logo.jpg" alt="" width="20" height="20" className="size-5 rounded-full md:hidden" />
              <span className="text-[11px] font-bold text-primary sm:text-xs">GavRan Farm · Smart Tracker</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="hidden items-center gap-1 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-emerald-600" />
                {t(text('नमुना डेटा', 'नमूना डेटा', 'Sample data'))}
              </span>
              <TrendingUp className="size-3.5 text-primary" />
            </div>
          </div>

          {/* Slim Sidebar (Desktop) + Horizontal Pills (Mobile) */}
          <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr] md:grid-cols-[164px_1fr] md:grid-rows-1">
            <aside className="overflow-x-auto border-b border-border/50 bg-forest px-2 py-1.5 text-forest-foreground md:overflow-y-auto md:border-r md:border-b-0 md:p-2.5">
              <div className="mb-2.5 hidden items-center gap-2 px-1.5 py-1 md:flex">
                <img src="/gavranfarm-logo.jpg" alt="" width="28" height="28" className="size-7 rounded-full border border-gold/50" />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-bold">GavRan Farm</p>
                  <p className="text-[10px] text-forest-foreground/65">Smart Tracker</p>
                </div>
              </div>
              <nav className="flex gap-1.5 md:flex-col md:gap-1" aria-label={t(text('डॅशबोर्ड विभाग', 'डैशबोर्ड अनुभाग', 'Dashboard sections'))}>
                {navigation.map((item) => (
                  <Button
                    variant="ghost"
                    key={item.id}
                    type="button"
                    aria-pressed={active === item.id}
                    onClick={() => setActive(item.id)}
                    className={`h-auto shrink-0 justify-start gap-1.5 rounded-full px-2.5 py-1 text-[11px] whitespace-nowrap transition-colors md:w-full md:rounded-lg md:px-2.5 md:py-1.5 md:text-xs md:whitespace-normal ${
                      active === item.id
                        ? 'bg-gold font-bold text-gold-foreground'
                        : 'text-forest-foreground/80 hover:bg-forest-foreground/10 hover:text-forest-foreground'
                    }`}
                  >
                    <item.icon className="size-3.5 shrink-0" />
                    <span className="md:truncate">{t(item.label)}</span>
                  </Button>
                ))}
              </nav>
            </aside>

            {/* Tablet Main Dashboard Content */}
            <div className="flex min-h-0 min-w-0 flex-col justify-between overflow-y-auto p-2.5 sm:p-3.5">
              {/* Compact Header Row inside Main Panel */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-bold text-primary sm:text-base">{activeItem ? t(activeItem.label) : ''}</h3>
                  <span className="hidden text-[11px] text-muted-foreground sm:inline">· {t(text('आजची स्थिती', 'आज की स्थिति', 'Today'))}</span>
                </div>
                <span className="rounded-md bg-gold/20 px-2 py-0.5 text-[11px] font-bold text-primary tabular-nums md:hidden">
                  {t(text('नफा ₹1,000', 'लाभ ₹1,000', 'Profit ₹1,000'))}
                </span>
              </div>

              {/* 3-Column Compact Stats Grid (6 cards in 2 tight rows) */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {stats.map((stat) => (
                  <article key={stat.label.en} className="rounded-lg border border-[#E5DEC9] bg-background/80 p-2 sm:p-2.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="flex size-5 items-center justify-center rounded bg-card text-primary shadow-xs sm:size-6">
                        <stat.icon className="size-3 sm:size-3.5" />
                      </span>
                      <ArrowUpRight className="size-3 text-gold" />
                    </div>
                    <p className="mt-1 truncate text-[10px] leading-tight text-muted-foreground sm:text-[11px]">{t(stat.label)}</p>
                    <p className="mt-0.5 text-sm font-extrabold text-primary tabular-nums sm:text-base md:text-lg">{stat.value}</p>
                  </article>
                ))}
              </div>

              {/* Compact Egg Production Chart + Financial Summary fitting inside tablet height */}
              <div className="mt-2 grid min-h-0 flex-1 gap-2 md:grid-cols-[1.55fr_0.75fr] md:gap-2.5">
                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[#E5DEC9] bg-background p-2.5 sm:p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-primary sm:text-sm">{t(text('अंडी उत्पादनाचा ट्रेंड', 'अंडा उत्पादन का रुझान', 'Egg production trend'))}</h4>
                    <select
                      aria-label={t(text('उत्पादन आठवडा निवडा', 'उत्पादन सप्ताह चुनें', 'Select production week'))}
                      value={period}
                      onChange={(event) => {
                        setPeriod(event.target.value === 'current' ? 'current' : 'previous');
                        setSelected(6);
                      }}
                      className="rounded border border-border bg-card px-2 py-0.5 text-[11px] text-primary"
                    >
                      <option value="current">{t(text('हा आठवडा', 'यह सप्ताह', 'This week'))}</option>
                      <option value="previous">{t(text('मागील आठवडा', 'पिछला सप्ताह', 'Last week'))}</option>
                    </select>
                  </div>
                  <svg viewBox="0 0 700 185" className="my-1 h-24 w-full sm:h-28 md:h-32" role="img" aria-label={t(text('आठवड्याच्या अंडी उत्पादनाचा रेषा आलेख', 'साप्ताहिक अंडा उत्पादन रेखा चार्ट', 'Weekly egg production line chart'))}>
                    {[34, 78, 122, 162].map((y) => <line key={y} x1="28" x2="672" y1={y} y2={y} stroke="var(--border)" strokeDasharray="4 4" />)}
                    <path d={path} fill="none" stroke="var(--primary)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    {points.map((point, index) => (
                      <g key={labels[index]} onClick={() => setSelected(index)} className="cursor-pointer">
                        <circle cx={point.x} cy={point.y} r={selected === index ? 7 : 5} fill={selected === index ? 'var(--gold)' : 'var(--primary)'} />
                        <text x={point.x} y="180" textAnchor="middle" className="fill-muted-foreground text-xs">{labels[index]}</text>
                      </g>
                    ))}
                  </svg>
                  <p className="text-[11px] text-muted-foreground">
                    {labels[selected]}: <strong className="text-primary">{values[selected]} {t(text('अंडी', 'अंडे', 'eggs'))}</strong>
                  </p>
                </div>

                <div className="hidden flex-col justify-between rounded-lg bg-forest p-3 text-forest-foreground md:flex">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <IndianRupee className="size-4 text-gold" />
                      <h4 className="text-xs font-bold sm:text-sm">{t(text('आजचा आर्थिक हिशोब', 'आज का वित्तीय हिसाब', 'Today’s financial summary'))}</h4>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-xs">
                      <div className="flex justify-between gap-2 text-forest-foreground/75">
                        <span>{t(text('आजची विक्री', 'आज की आय', 'Today’s income'))}</span>
                        <span className="tabular-nums">₹ 1,850</span>
                      </div>
                      <div className="flex justify-between gap-2 text-forest-foreground/75">
                        <span>{t(text('आजचा खर्च', 'आज का खर्च', 'Today’s expenses'))}</span>
                        <span className="tabular-nums">₹ 850</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 rounded-lg border border-gold/40 bg-forest-foreground/5 p-2.5">
                    <p className="text-[11px] text-gold">{t(text('आजचा नफा', 'आज का लाभ', 'Today’s profit'))}</p>
                    <p className="mt-0.5 text-xl font-bold text-gold tabular-nums">₹ 1,000</p>
                  </div>
                  <p className="mt-1.5 text-[10px] leading-tight text-forest-foreground/55">{t(text('केवळ नमुना आकडे; हमी नाही.', 'केवल नमूना आंकड़े।', 'Sample figures only.'))}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </section>;
}

export function ServiceCards() {
  const t = useT();
  const services = [
    { icon: Bird, image: hensPhoto, video: '/videos/service-hens.mp4', title: text('कोंबडी व पक्षी व्यवस्थापन', 'मुर्गी व पक्षी प्रबंधन', 'Hen & bird management'), desc: text('बॅच, वय, संख्या आणि आरोग्याची एकत्र नोंद.', 'बैच, उम्र, संख्या और स्वास्थ्य का एकत्र रिकॉर्ड।', 'Batches, age, bird counts and health records together.') },
    { icon: Egg, image: chicksPhoto, video: '/videos/service-chicks.mp4', title: text('अंडी व इनक्युबेटर व्यवस्थापन', 'अंडे व इनक्यूबेटर प्रबंधन', 'Egg & incubator management'), desc: text('दैनिक उत्पादन, उबवणी आणि पिल्लांची स्पष्ट माहिती.', 'दैनिक उत्पादन, हैचिंग और चूज़ों की स्पष्ट जानकारी।', 'Clear records for daily production, hatching and chicks.') },
    { icon: Package, image: feedPhoto, video: '/videos/service-feed.mp4', title: text('खाद्य व औषध व्यवस्थापन', 'फ़ीड व दवा प्रबंधन', 'Feed & medicine management'), desc: text('साठा, वापर आणि लसीकरणाच्या आठवणी एका ठिकाणी.', 'स्टॉक, उपयोग और टीकाकरण की यादें एक जगह।', 'Stock, usage and vaccination reminders in one place.') },
    { icon: Wallet, image: eggsPhoto, video: '/videos/service-eggs.mp4', title: text('हिशोब व नफा-तोटा', 'हिसाब व लाभ-हानि', 'Accounts & profit-loss'), desc: text('विक्री, खर्च आणि बाकी रकमेचा सोपा हिशोब.', 'बिक्री, खर्च और बाकी राशि का आसान हिसाब।', 'Simple records for sales, expenses and outstanding dues.') },
  ];

  return <section className="agri-section border-y border-[#E5DEC9] bg-[#FAF7F2]">
    <RevealOnScroll className="agri-wrap">
      <div className="mx-auto mb-9 max-w-2xl text-center">
        <p className="agri-kicker">{t(text('एक ॲप. संपूर्ण फार्म.', 'एक ऐप. पूरा फार्म.', 'ONE APP. YOUR WHOLE FARM.'))}</p>
        <h2 className="agri-title mt-2">{t(text('आमच्या सेवा', 'हमारी सेवाएं', 'Our services'))}</h2>
        <p className="mt-3 text-muted-foreground">{t(text('गावरान फार्मच्या रोजच्या गरजांसाठी सोपे आणि उपयोगी मराठी साधन.', 'देशी फार्म की रोज़ की ज़रूरतों के लिए आसान और उपयोगी साधन।', 'Simple, useful tools for the everyday needs of a desi farm.'))}</p>
      </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => <a key={service.title.en} href="#dashboard" className="card-lift-glow group overflow-hidden rounded-2xl border border-border bg-card shadow-soft" aria-label={`${t(service.title)} — ${t(text('डेमो पहा', 'डेमो देखें', 'view demo'))}`}>
          <div className="relative overflow-hidden rounded-t-2xl bg-[#122B22]">
            <video
              src={service.video}
              poster={service.image}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label={t(service.title)}
              className="aspect-[4/5] w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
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
