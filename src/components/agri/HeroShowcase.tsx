import { ArrowRight, Headphones, Leaf, MonitorSmartphone, Play, ShieldCheck, Sprout, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { text } from '@/lib/agri-content';
import { useLang, useT } from '@/lib/i18n';
import { whatsappLink } from '@/lib/site';
import farmPhoto from '@/assets/hero-desi-poultry.jpg';

const trustItems = [
  { icon: ShieldCheck, label: text('सुरक्षित डेटा व्यवस्थापन', 'सुरक्षित और भरोसेमंद डेटा प्रबंधन', 'Secure and reliable data management') },
  { icon: TrendingUp, label: text('वाढती प्रगती', 'खेती के व्यवसाय में बढ़ती प्रगति', 'Growing progress in your farm business') },
  { icon: Headphones, label: text('24x7 सपोर्ट (WhatsApp + Call)', '24x7 सपोर्ट (WhatsApp + Call)', '24x7 support (WhatsApp + Call)') },
  { icon: MonitorSmartphone, label: text('मोबाईल व डेस्कटॉप', 'मोबाइल और डेस्कटॉप दोनों पर उपलब्ध', 'Available on mobile and desktop') },
  { icon: Leaf, label: text('नैसर्गिक पालन', 'प्राकृतिक और स्वस्थ पालन', 'Natural and healthy poultry care') },
];

export function HeroShowcase() {
  const t = useT();
  const { lang } = useLang();

  return <>
    <section className="premium-hero farm-hero bg-forest text-forest-foreground">
      <div className="agri-wrap farm-hero-copy">
        <p className="inline-flex items-center gap-2 rounded-full border border-forest-foreground/20 bg-forest-foreground/5 px-4 py-2 text-sm font-semibold text-gold">
          <Sprout className="size-4" /> GavRan Farm · {t(text('स्मार्ट कुक्कुटपालन', 'स्मार्ट पोल्ट्री', 'Smart poultry'))}
        </p>
        <h1 className="mt-6 max-w-3xl">
          {lang === 'mr'
            ? <>गावरान कुक्कुटपालनाचा <em className="not-italic text-gold">आधुनिक आणि पारदर्शक प्रवास.</em></>
            : lang === 'hi'
              ? <>देशी कुक्कुटपालन की <em className="not-italic text-gold">आधुनिक और पारदर्शी यात्रा।</em></>
              : <>An honest, <em className="font-accent not-italic text-gold">modern</em> journey in desi poultry.</>}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest-foreground/80">
          {t(text(
            'प्रगत तंत्रज्ञानाच्या मदतीने आपल्या गावरान फार्मचे स्मार्ट व्यवस्थापन करा आणि अधिक नफा मिळवा.',
            'आधुनिक तकनीक की मदद से अपने देशी फार्म का स्मार्ट प्रबंधन करें और अधिक लाभ कमाएं।',
            'Manage your desi farm smartly with modern technology and work towards better profits.',))}
        </p>
               <div className="mt-8 flex flex-wrap gap-3">
       <Button asChild variant="gold" size="xl">
         <a href="#dashboard"><Play fill="currentColor" />{t(text('डेमो पहा', 'डेमो देखें', 'Watch the demo'))}</a>
       </Button>
        <Button asChild variant="pineOutline" size="xl">
          <a href="#ebook">{t(text('ई-बुक पहा (₹99)', 'ई-बुक देखें (₹99)', 'View E-book (₹99)'))}<ArrowRight /></a>
        </Button>
     </div>
        <p className="mt-5 text-sm text-forest-foreground/65">
          {t(text('मोफत इंटरॲक्टिव्ह डेमो · कोणतेही पेमेंट आवश्यक नाही', 'मुफ़्त इंटरैक्टिव डेमो · कोई भुगतान आवश्यक नहीं', 'Free interactive demo · no payment required'))}
        </p>
      </div>
      <div className="farm-hero-visual">
        <img src={farmPhoto} alt={t(text('निरोगी गावरान मोर, कोंबड्या आणि पिल्ले', 'स्वस्थ देशी मुर्गा, मुर्गियाँ और चूज़े', 'Healthy desi rooster, hens and chicks'))} />
        <div className="farm-hero-visual-shade" aria-hidden="true" />
      </div>
    </section>

    <section className="border-b border-border bg-card" aria-label={t(text('GavRan Farm विश्वास वैशिष्ट्ये', 'GavRan Farm विश्वास विशेषताएं', 'GavRan Farm trust features'))}>
      <div className="agri-wrap grid gap-px overflow-hidden py-2 sm:grid-cols-2 lg:grid-cols-5">
        {trustItems.map((item, index) => {
          const content = <>
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-primary"><item.icon className="size-5" /></span>
            <span className="text-sm font-semibold leading-snug text-primary">{t(item.label)}</span>
          </>;
          return index === 2
            ? <a key={item.label.en} href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-lg px-3 py-4 transition-colors hover:bg-secondary/60">{content}</a>
            : <div key={item.label.en} className="flex items-center gap-3 px-3 py-4">{content}</div>;
        })}
      </div>
    </section>
  </>;
}
