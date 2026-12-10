import { ArrowRight, ArrowUpRight, Baby, Bird, CalendarCheck2, ChevronLeft, ChevronRight, CircleHelp, Egg, IndianRupee, LayoutDashboard, Package, Pause, Play, ShieldCheck, Sprout, Syringe, Thermometer, Timer, TrendingUp, Wallet } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '@/components/ui/carousel';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { text } from '@/lib/agri-content';
import { type T, useLang, useT } from '@/lib/i18n';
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
] as const;

type TabId = (typeof navigation)[number]['id'];
const autoPlayTabs: readonly TabId[] = ['dashboard', 'birds', 'eggs', 'feed', 'accounts'];

type TabViewData = {
  subtitle: T;
  mobileBadge: T;
  stats: readonly { icon: typeof Bird; label: T; value: string }[];
  chartTitle: T;
  chartUnit: T;
  currentValues: readonly number[];
  previousValues: readonly number[];
  minValue: number;
  maxValue: number;
  summaryIcon: typeof IndianRupee;
  summaryTitle: T;
  summaryRows: readonly { label: T; value: string }[];
  highlightLabel: T;
  highlightValue: string;
};

const tabViews: Record<TabId, TabViewData> = {
  dashboard: {
    subtitle: text('आजची स्थिती', 'आज की स्थिति', 'Today'),
    mobileBadge: text('नफा ₹1,000', 'लाभ ₹1,000', 'Profit ₹1,000'),
    stats: [
      { icon: Bird, label: text('एकूण कोंबड्या', 'कुल मुर्गियाँ', 'Total hens'), value: '250' },
      { icon: Egg, label: text('आजची अंडी', 'आज के अंडे', 'Today’s eggs'), value: '148' },
      { icon: Sprout, label: text('उबवणी अंडी', 'उबवणी अंडे', 'Hatching eggs'), value: '120' },
      { icon: Timer, label: text('इनक्युबेटरमध्ये', 'इनक्यूबेटर में', 'In incubator'), value: '100' },
      { icon: Baby, label: text('उबवलेली पिल्ले', 'उबवले चूज़े', 'Hatched chicks'), value: '90' },
      { icon: Package, label: text('खाद्य साठा', 'फ़ीड स्टॉक', 'Feed stock'), value: '75 kg' },
    ],
    chartTitle: text('अंडी उत्पादनाचा ट्रेंड', 'अंडा उत्पादन का रुझान', 'Egg production trend'),
    chartUnit: text('अंडी', 'अंडे', 'eggs'),
    currentValues: [112, 124, 119, 132, 128, 141, 148],
    previousValues: [102, 110, 117, 115, 126, 132, 137],
    minValue: 90,
    maxValue: 160,
    summaryIcon: IndianRupee,
    summaryTitle: text('आजचा आर्थिक हिशोब', 'आज का वित्तीय हिसाब', 'Today’s financial summary'),
    summaryRows: [
      { label: text('आजची विक्री', 'आज की आय', 'Today’s income'), value: '₹ 1,850' },
      { label: text('आजचा खर्च', 'आज का खर्च', 'Today’s expenses'), value: '₹ 850' },
    ],
    highlightLabel: text('आजचा नफा', 'आज का लाभ', 'Today’s profit'),
    highlightValue: '₹ 1,000',
  },
  birds: {
    subtitle: text('बॅच व आरोग्य स्थिती', 'बैच व स्वास्थ्य स्थिति', 'Flock & health'),
    mobileBadge: text('निरोगी 98%', 'स्वस्थ 98%', 'Healthy 98%'),
    stats: [
      { icon: Bird, label: text('एकूण पक्षी', 'कुल पक्षी', 'Total birds'), value: '250' },
      { icon: CalendarCheck2, label: text('सक्रिय बॅचेस', 'सक्रिय बैच', 'Active batches'), value: '03' },
      { icon: Egg, label: text('अंडी देणाऱ्या', 'अंडे देने वाली', 'Layer hens'), value: '180' },
      { icon: Baby, label: text('वाढणारी पिल्ले', 'बढ़ते चूज़े', 'Growing chicks'), value: '70' },
      { icon: ShieldCheck, label: text('निरोगी दर', 'स्वस्थ दर', 'Health score'), value: '98%' },
      { icon: Syringe, label: text('पुढील लसीकरण', 'अगला टीकाकरण', 'Next vaccine'), value: '3 Days' },
    ],
    chartTitle: text('बॅच आरोग्य व वाढ (%)', 'बैच स्वास्थ्य व वृद्धि (%)', 'Flock health score (%)'),
    chartUnit: text('% निरोगी', '% स्वस्थ', '% healthy'),
    currentValues: [93, 94, 95, 96, 97, 98, 98],
    previousValues: [90, 91, 92, 92, 93, 94, 95],
    minValue: 85,
    maxValue: 100,
    summaryIcon: Syringe,
    summaryTitle: text('शेड व लसीकरण आढावा', 'शेड व टीकाकरण सार', 'Shed & vaccine summary'),
    summaryRows: [
      { label: text('शेड A (अंडी कोंबड्या)', 'शेड A (मुर्गियाँ)', 'Shed A (Layers)'), value: '180' },
      { label: text('ब्रूडर B (पिल्ले)', 'ब्रूडर B (चूज़े)', 'Brooder B (Chicks)'), value: '70' },
    ],
    highlightLabel: text('लसीकरण स्थिती', 'टीकाकरण स्थिति', 'Vaccine status'),
    highlightValue: '98% OK',
  },
  eggs: {
    subtitle: text('उत्पादन व उबवणी', 'उत्पादन व हैचिंग', 'Production & hatch'),
    mobileBadge: text('उबवणी 92%', 'हैचिंग 92%', 'Fertility 92%'),
    stats: [
      { icon: Egg, label: text('आजची अंडी', 'आज के अंडे', 'Today’s eggs'), value: '148' },
      { icon: TrendingUp, label: text('साप्ताहिक अंडी', 'साप्ताहिक अंडे', 'Weekly eggs'), value: '888' },
      { icon: Timer, label: text('इनक्युबेटर अंडी', 'इनक्यूबेटर अंडे', 'Incubator eggs'), value: '100' },
      { icon: Sprout, label: text('उबवण दिवस', 'हैचिंग दिन', 'Hatch day'), value: '18 / 21' },
      { icon: Thermometer, label: text('तापमान / आर्द्रता', 'तापमान / नमी', 'Temp / Humidity'), value: '37.7°C' },
      { icon: Baby, label: text('उबवलेली पिल्ले', 'निकले चूज़े', 'Hatched chicks'), value: '90' },
    ],
    chartTitle: text('दैनिक अंडी संकलन', 'दैनिक अंडा संग्रह', 'Daily egg collection'),
    chartUnit: text('अंडी', 'अंडे', 'eggs'),
    currentValues: [122, 128, 126, 136, 134, 144, 148],
    previousValues: [110, 116, 118, 120, 124, 130, 134],
    minValue: 100,
    maxValue: 160,
    summaryIcon: Thermometer,
    summaryTitle: text('इनक्युबेटर बॅच 01', 'इनक्यूबेटर बैच 01', 'Incubator Batch 01'),
    summaryRows: [
      { label: text('अंडी उबवण क्षमता', 'अंडा उर्वरता दर', 'Fertility rate'), value: '92%' },
      { label: text('उबवणीचा दिवस', 'हैचिंग दिवस', 'Cycle day'), value: '18 / 21' },
    ],
    highlightLabel: text('अपेक्षित पिल्ले', 'अपेक्षित चूज़े', 'Expected chicks'),
    highlightValue: '90',
  },
  feed: {
    subtitle: text('साठा व दैनिक वापर', 'स्टॉक व दैनिक उपयोग', 'Stock & usage'),
    mobileBadge: text('साठा 75 kg', 'स्टॉक 75 kg', 'Stock 75 kg'),
    stats: [
      { icon: Package, label: text('एकूण खाद्य साठा', 'कुल फ़ीड स्टॉक', 'Total feed stock'), value: '75 kg' },
      { icon: Sprout, label: text('मका भरडा', 'मक्का दलिया', 'Maize mash'), value: '42 kg' },
      { icon: Baby, label: text('पिल्ले स्टार्टर', 'चूज़ा स्टार्टर', 'Chick starter'), value: '21 kg' },
      { icon: ShieldCheck, label: text('कॅल्शियम / ग्रिट', 'कैल्शियम ग्रिट', 'Shell grit'), value: '12 kg' },
      { icon: Timer, label: text('दैनिक वापर', 'दैनिक उपयोग', 'Daily usage'), value: '14 kg' },
      { icon: CalendarCheck2, label: text('शिल्लक दिवस', 'शेष दिन', 'Days left'), value: '5 Days' },
    ],
    chartTitle: text('दैनिक खाद्य वापर (kg)', 'दैनिक फ़ीड उपयोग (kg)', 'Daily feed usage (kg)'),
    chartUnit: text('किलो', 'किलो', 'kg'),
    currentValues: [12, 13, 12, 14, 13, 15, 14],
    previousValues: [11, 12, 12, 13, 13, 13, 14],
    minValue: 8,
    maxValue: 18,
    summaryIcon: Package,
    summaryTitle: text('खाद्य खर्च बचत', 'फ़ीड खर्च बचत', 'Feed cost summary'),
    summaryRows: [
      { label: text('आजचा खाद्य खर्च', 'आज का फ़ीड खर्च', 'Today’s feed cost'), value: '₹ 560' },
      { label: text('घरगुती चारा बचत', 'घरेलू चारा बचत', 'Green fodder saved'), value: '₹ 420' },
    ],
    highlightLabel: text('साठा पुरेल', 'स्टॉक चलेगा', 'Stock runway'),
    highlightValue: '5 Days',
  },
  accounts: {
    subtitle: text('मासिक नफा-तोटा', 'मासिक लाभ-हानि', 'Monthly accounts'),
    mobileBadge: text('नफा ₹24,300', 'लाभ ₹24,300', 'Profit ₹24,300'),
    stats: [
      { icon: IndianRupee, label: text('मासिक विक्री', 'मासिक बिक्री', 'Monthly sales'), value: '₹48,500' },
      { icon: Wallet, label: text('खाद्य व इतर खर्च', 'फ़ीड व अन्य खर्च', 'Total expenses'), value: '₹24,200' },
      { icon: TrendingUp, label: text('निव्वळ नफा', 'शुद्ध लाभ', 'Net profit'), value: '₹24,300' },
      { icon: Egg, label: text('विकलेली अंडी', 'बेचे गए अंडे', 'Eggs sold'), value: '2,420' },
      { icon: Timer, label: text('येणे बाकी', 'बकाया राशि', 'Pending dues'), value: '₹1,200' },
      { icon: ShieldCheck, label: text('नफा प्रमाण', 'लाभ मार्जिन', 'Profit margin'), value: '50%' },
    ],
    chartTitle: text('दैनिक निव्वळ नफा (₹)', 'दैनिक शुद्ध लाभ (₹)', 'Daily net profit (₹)'),
    chartUnit: text('₹', '₹', '₹'),
    currentValues: [780, 860, 820, 940, 910, 980, 1000],
    previousValues: [680, 720, 750, 790, 830, 870, 890],
    minValue: 600,
    maxValue: 1100,
    summaryIcon: Wallet,
    summaryTitle: text('महिन्याचा ताळेबंद', 'मासिक बैलेंस शीट', 'Monthly balance'),
    summaryRows: [
      { label: text('एकूण जमा', 'कुल आय', 'Total income'), value: '₹ 48,500' },
      { label: text('एकूण खर्च', 'कुल खर्च', 'Total expense'), value: '₹ 24,200' },
    ],
    highlightLabel: text('निव्वळ नफा', 'शुद्ध लाभ', 'Net profit'),
    highlightValue: '₹ 24,300',
  },
  help: {
    subtitle: text('मार्गदर्शन व मदत', 'मार्गदर्शन व सहायता', 'Guides & support'),
    mobileBadge: text('24x7 मदत', '24x7 मदद', '24x7 Help'),
    stats: [
      { icon: CircleHelp, label: text('मराठी मदत धडे', 'हिंदी/मराठी गाइड', 'Video guides'), value: '15' },
      { icon: Syringe, label: text('लसीकरण चार्ट', 'टीकाकरण चार्ट', 'Vaccine chart'), value: 'Ready' },
      { icon: Package, label: text('खाद्य प्रमाण तक्ता', 'फ़ीड चार्ट', 'Feed calculator'), value: 'Active' },
      { icon: ShieldCheck, label: text('डेटा बॅकअप', 'डेटा बैकअप', 'Cloud backup'), value: '100%' },
      { icon: Timer, label: text('WhatsApp प्रतिसाद', 'WhatsApp उत्तर', 'Support reply'), value: '< 1 hr' },
      { icon: Bird, label: text('फार्म तज्ज्ञ सल्ला', 'फार्म विशेषज्ञ', 'Expert advice'), value: 'Free' },
    ],
    chartTitle: text('अंडी उत्पादनाचा ट्रेंड', 'अंडा उत्पादन का रुझान', 'Egg production trend'),
    chartUnit: text('अंडी', 'अंडे', 'eggs'),
    currentValues: [112, 124, 119, 132, 128, 141, 148],
    previousValues: [102, 110, 117, 115, 126, 132, 137],
    minValue: 90,
    maxValue: 160,
    summaryIcon: CircleHelp,
    summaryTitle: text('थेट फार्म मदत', 'सीधी फार्म सहायता', 'Direct farm support'),
    summaryRows: [
      { label: text('भाषा पर्याय', 'भाषा विकल्प', 'Languages'), value: 'MR · HI · EN' },
      { label: text('WhatsApp सपोर्ट', 'WhatsApp सपोर्ट', 'WhatsApp line'), value: 'Active' },
    ],
    highlightLabel: text('मदत उपलब्ध', 'सहायता उपलब्ध', 'Support status'),
    highlightValue: '24×7',
  },
};

export function DashboardPreview() {
  const t = useT();
  const { lang } = useLang();
  const [active, setActive] = useState<TabId>('dashboard');
  const [period, setPeriod] = useState<'current' | 'previous'>('current');
  const [selected, setSelected] = useState(6);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tickCount, setTickCount] = useState(0);

  useEffect(() => {
    if (!autoPlay) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setActive((prev) => {
        const idx = autoPlayTabs.indexOf(prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % autoPlayTabs.length;
        return autoPlayTabs[nextIdx] ?? 'dashboard';
      });
      setTickCount((prev) => prev + 1);
    }, 3000);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const labels = lang === 'en'
    ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    : lang === 'hi'
      ? ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि']
      : ['सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि'];

  const activeItem = navigation.find((item) => item.id === active) ?? navigation[0];
  const view = tabViews[active] ?? tabViews.dashboard;
  const values = period === 'current' ? view.currentValues : view.previousValues;
  const span = Math.max(1, view.maxValue - view.minValue);
  const points = values.map((value, index) => ({
    x: 34 + index * 105,
    y: 164 - ((value - view.minValue) / span) * 126,
  }));
  const path = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');
  const SummaryIcon = view.summaryIcon;

  return <section id="dashboard" className="scroll-mt-20 agri-section bg-[#FAF7F2]">
    <RevealOnScroll className="agri-wrap">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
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
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-pressed={autoPlay}
                className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[10px] font-bold text-primary transition-colors hover:border-gold/60 hover:bg-secondary"
              >
                {autoPlay ? <Pause className="size-2.5 text-gold" /> : <Play className="size-2.5 text-primary" />}
                <span>{autoPlay ? t(text('ऑटो डेमो चालू', 'ऑटो डेमो चालू', 'Auto Demo')) : t(text('सुरू करा', 'चलाएं', 'Play Demo'))}</span>
              </button>
              <span className="hidden items-center gap-1 sm:inline-flex">
                <span className="size-1.5 rounded-full bg-emerald-600" />
                {t(text('नमुना डेटा', 'नमूना डेटा', 'Sample data'))}
              </span>
              <TrendingUp className="size-3.5 text-primary" />
            </div>
          </div>

          {/* Slim Sidebar (Desktop) + Horizontal Pills (Mobile) */}
          <div className="grid min-h-0 flex-1 grid-rows-[auto_1fr] md:grid-cols-[176px_1fr] md:grid-rows-1">
            <aside className="overflow-x-auto border-b border-border/50 bg-forest px-2 py-1.5 text-forest-foreground md:overflow-y-auto md:border-r md:border-b-0 md:p-2.5">
              <div className="mb-2.5 hidden items-center gap-2 px-1.5 py-1 md:flex">
                <img src="/gavranfarm-logo.jpg" alt="" width="28" height="28" className="size-7 rounded-full border border-gold/50" />
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-bold">GavRan Farm</p>
                  <p className="text-[10px] text-forest-foreground/65">Smart Tracker</p>
                </div>
              </div>
              <nav className="flex gap-1.5 md:flex-col md:gap-1" aria-label={t(text('डॅशबोर्ड विभाग', 'डैशबोर्ड अनुभाग', 'Dashboard sections'))}>
                {navigation.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <Button
                      variant="ghost"
                      key={item.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActive(item.id);
                        setAutoPlay(false);
                      }}
                      className={`relative h-auto shrink-0 justify-start gap-1.5 rounded-full px-2.5 py-1 text-[11px] whitespace-nowrap transition-all duration-300 md:w-full md:rounded-lg md:px-2.5 md:py-1.5 md:text-xs md:whitespace-normal ${
                        isActive
                          ? 'bg-gold font-bold text-gold-foreground shadow-sm ring-2 ring-[#FAF7F2]/40'
                          : 'text-forest-foreground/80 hover:bg-forest-foreground/10 hover:text-forest-foreground'
                      }`}
                    >
                      <item.icon className="size-3.5 shrink-0" />
                      <span className="md:truncate">{t(item.label)}</span>
                      {isActive && autoPlay && (
                        <span
                          key={`tab-pulse-${item.id}-${tickCount}`}
                          aria-hidden="true"
                          className="tracker-tap-ripple pointer-events-none absolute top-1/2 right-2 size-4 rounded-full border border-[#122B22]/50 bg-[#FAF7F2]/40"
                        />
                      )}
                    </Button>
                  );
                })}
              </nav>
            </aside>

            {/* Tablet Main Dashboard Content */}
            <div key={`panel-${active}`} className="tracker-panel-fade flex min-h-0 min-w-0 flex-col justify-between overflow-y-auto p-2.5 sm:p-3.5">
              {/* Compact Header Row inside Main Panel */}
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-bold text-primary sm:text-base">{activeItem ? t(activeItem.label) : ''}</h3>
                  <span className="hidden text-[11px] text-muted-foreground sm:inline">· {t(view.subtitle)}</span>
                </div>
                <span className="rounded-md bg-gold/20 px-2 py-0.5 text-[11px] font-bold text-primary tabular-nums md:hidden">
                  {t(view.mobileBadge)}
                </span>
              </div>

              {/* 3-Column Compact Stats Grid (6 cards in 2 tight rows) */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                {view.stats.map((stat) => (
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

              {/* Compact Chart + Contextual Summary fitting inside tablet height */}
              <div className="mt-2 grid min-h-0 flex-1 gap-2 md:grid-cols-[1.55fr_0.75fr] md:gap-2.5">
                <div className="flex min-w-0 flex-col justify-between rounded-lg border border-[#E5DEC9] bg-background p-2.5 sm:p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-primary sm:text-sm">{t(view.chartTitle)}</h4>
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
                  <svg viewBox="0 0 700 185" className="my-1 h-24 w-full sm:h-28 md:h-32" role="img" aria-label={t(view.chartTitle)}>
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
                    {labels[selected]}: <strong className="text-primary tabular-nums">{values[selected]} {t(view.chartUnit)}</strong>
                  </p>
                </div>

                <div className="hidden flex-col justify-between rounded-lg bg-forest p-3 text-forest-foreground md:flex">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <SummaryIcon className="size-4 text-gold" />
                      <h4 className="text-xs font-bold sm:text-sm">{t(view.summaryTitle)}</h4>
                    </div>
                    <div className="mt-2.5 space-y-1.5 text-xs">
                      {view.summaryRows.map((row) => (
                        <div key={row.label.en} className="flex justify-between gap-2 text-forest-foreground/75">
                          <span className="truncate">{t(row.label)}</span>
                          <span className="shrink-0 tabular-nums">{row.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 rounded-lg border border-gold/40 bg-forest-foreground/5 p-2.5">
                    <p className="text-[11px] text-gold">{t(view.highlightLabel)}</p>
                    <p className="mt-0.5 text-xl font-bold text-gold tabular-nums">{view.highlightValue}</p>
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
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const services = [
    { icon: Bird, image: hensPhoto, video: '/videos/service-hens.mp4', title: text('कोंबडी व पक्षी व्यवस्थापन', 'मुर्गी व पक्षी प्रबंधन', 'Hen & bird management'), desc: text('बॅच, वय, संख्या आणि आरोग्याची एकत्र नोंद.', 'बैच, उम्र, संख्या और स्वास्थ्य का एकत्र रिकॉर्ड।', 'Batches, age, bird counts and health records together.') },
    { icon: Egg, image: chicksPhoto, video: '/videos/service-chicks.mp4', title: text('अंडी व इनक्युबेटर व्यवस्थापन', 'अंडे व इनक्यूबेटर प्रबंधन', 'Egg & incubator management'), desc: text('दैनिक उत्पादन, उबवणी आणि पिल्लांची स्पष्ट माहिती.', 'दैनिक उत्पादन, हैचिंग और चूज़ों की स्पष्ट जानकारी।', 'Clear records for daily production, hatching and chicks.') },
    { icon: Package, image: feedPhoto, video: '/videos/service-feed.mp4', title: text('खाद्य व औषध व्यवस्थापन', 'फ़ीड व दवा प्रबंधन', 'Feed & medicine management'), desc: text('साठा, वापर आणि लसीकरणाच्या आठवणी एका ठिकाणी.', 'स्टॉक, उपयोग और टीकाकरण की यादें एक जगह।', 'Stock, usage and vaccination reminders in one place.') },
    { icon: Wallet, image: eggsPhoto, video: '/videos/service-eggs.mp4', title: text('हिशोब व नफा-तोटा', 'हिसाब व लाभ-हानि', 'Accounts & profit-loss'), desc: text('विक्री, खर्च आणि बाकी रकमेचा सोपा हिशोब.', 'बिक्री, खर्च और बाकी राशि का आसान हिसाब।', 'Simple records for sales, expenses and outstanding dues.') },
  ];

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelectedIndex(api.selectedScrollSnap());
    onSelect();
    api.on('select', onSelect);
    api.on('reInit', onSelect);
    return () => {
      api.off('select', onSelect);
      api.off('reInit', onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || hovered) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      api.scrollNext();
    }, 2500);
    return () => window.clearInterval(id);
  }, [api, paused, hovered]);

  return <section className="agri-section border-y border-[#E5DEC9] bg-[#FAF7F2]">
    <RevealOnScroll className="agri-wrap">
      <div className="mx-auto mb-6 max-w-2xl text-center">
        <p className="agri-kicker">{t(text('एक ॲप. संपूर्ण फार्म.', 'एक ऐप. पूरा फार्म.', 'ONE APP. YOUR WHOLE FARM.'))}</p>
        <h2 className="agri-title mt-2">{t(text('आमच्या सेवा', 'हमारी सेवाएं', 'Our services'))}</h2>
        <p className="mt-2.5 text-muted-foreground">{t(text('गावरान फार्मच्या रोजच्या गरजांसाठी सोपे आणि उपयोगी मराठी साधन.', 'देशी फार्म की रोज़ की ज़रूरतों के लिए आसान और उपयोगी साधन।', 'Simple, useful tools for the everyday needs of a desi farm.'))}</p>
      </div>

      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocusCapture={() => setHovered(true)}
        onBlurCapture={() => setHovered(false)}
      >
        <Carousel
          setApi={setApi}
          opts={{ align: 'start', loop: true }}
          className="w-full"
          aria-label={t(text('आमच्या सेवा स्लाईडर', 'हमारी सेवाएं स्लाइडर', 'Our services slider'))}
        >
          <CarouselContent className="-ml-4 py-1">
            {services.map((service, index) => {
              const isActive = index === selectedIndex;
              return (
                <CarouselItem key={service.title.en} className="basis-[86%] pl-4 sm:basis-1/2 lg:basis-1/3">
                  <a
                    href="#dashboard"
                    className={`card-lift-glow group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-all duration-300 ${
                      isActive
                        ? 'border-[#C8963E] ring-1 ring-[#C8963E]/35'
                        : 'border-border'
                    }`}
                    aria-label={`${t(service.title)} — ${t(text('डेमो पहा', 'डेमो देखें', 'view demo'))}`}
                  >
                    <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-t-2xl bg-[#122B22]">
                      <video
                        src={service.video}
                        poster={service.image}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-label={t(service.title)}
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2.5 left-3 flex size-9 items-center justify-center rounded-full bg-card text-primary shadow-soft">
                        <service.icon className="size-4" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="text-base font-bold leading-snug text-primary">{t(service.title)}</h3>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">{t(service.desc)}</p>
                      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                        <span className="text-sm font-semibold text-primary">{t(text('डेमोमध्ये पहा', 'डेमो में देखें', 'Explore the demo'))}</span>
                        <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
                          <ArrowRight className="size-4" />
                        </span>
                      </div>
                    </div>
                  </a>
                </CarouselItem>
              );
            })}
          </CarouselContent>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label={t(text('सेवा निवडा', 'सेवा चुनें', 'Select service slide'))}>
              {services.map((service, index) => {
                const active = index === selectedIndex;
                return (
                  <button
                    key={service.title.en}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={t(service.title)}
                    onClick={() => api?.scrollTo(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      active ? 'w-7 bg-primary' : 'w-2.5 bg-border hover:bg-primary/40'
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPaused((prev) => !prev)}
                aria-pressed={paused}
                className="h-8 gap-1.5 bg-card text-xs whitespace-nowrap shrink-0"
              >
                {paused ? <Play className="size-3" /> : <Pause className="size-3" />}
                {paused
                  ? t(text('पुढे चालवा', 'चलाएं', 'Resume'))
                  : t(text('थांबवा', 'रोकें', 'Pause'))}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => api?.scrollPrev()}
                aria-label={t(text('मागील सेवा', 'पिछली सेवा', 'Previous service'))}
                className="size-8 bg-card"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => api?.scrollNext()}
                aria-label={t(text('पुढील सेवा', 'अगली सेवा', 'Next service'))}
                className="size-8 bg-card"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </Carousel>
      </div>
    </RevealOnScroll>
  </section>;
}
