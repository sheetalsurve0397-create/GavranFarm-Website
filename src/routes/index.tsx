import { createFileRoute } from '@tanstack/react-router';
import { HeroShowcase } from '@/components/agri/HeroShowcase';
import { FreshEggsOrderSection } from '@/components/agri/FreshEggsOrderSection';
import { FiveStepTimeline } from '@/components/agri/FiveStepTimeline';
import { ThreePillarsSection } from '@/components/agri/ThreePillarsSection';
import { FarmShowcaseMarquee } from '@/components/agri/FarmShowcaseMarquee';
import { DashboardPreview, ServiceCards } from '@/components/agri/DashboardShowcase';
import { EbookShowcase } from '@/components/agri/EbookShowcase';
import { PlansTrustAndMarquee } from '@/components/agri/PlansTrustAndMarquee';
import { Journey, Founder, FaqList, Plans, SectionTitle } from '@/components/agri/Sections';
import { ProductCard } from '@/components/site/ProductCard';
import { RevealOnScroll } from '@/components/site/RevealOnScroll';
import { products } from '@/lib/content';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)' },
    { name: 'description', content: 'महाराष्ट्रातील गावरान कुक्कुटपालनासाठी मार्गदर्शन, लसीकरण नियोजन आणि स्मार्ट फार्म ॲप. 15 धडे व 50 पानांचे ई-बुक ₹99, PRO प्लॅन्स ₹99/महिना व ₹799/वर्ष.' },
    { property: 'og:title', content: 'GavRan Farm | गावरान कुक्कुटपालन मार्गदर्शन, लसीकरण वेळापत्रक व स्मार्ट फार्म ॲप (महाराष्ट्र)' },
    { property: 'og:description', content: 'गावरान कुक्कुटपालन मार्गदर्शन आणि स्मार्ट फार्म व्यवस्थापन. वार्षिक ₹799 प्लॅनसोबत ₹99 चे 15-धड्यांचे, 50 पानांचे ई-बुक मोफत.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://gavranfarm.lovable.app/' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://gavranfarm.lovable.app/' }] }),
  component: Home,
});

function Home() {
  const t = useT();
  return <>
    <HeroShowcase />
    <FiveStepTimeline />
    <ThreePillarsSection />
    <FarmShowcaseMarquee />
    <DashboardPreview />
    <section id="plans" className="agri-section scroll-mt-24 bg-forest"><RevealOnScroll className="agri-wrap"><Plans /></RevealOnScroll></section>
    <PlansTrustAndMarquee />
    <EbookShowcase />
    <ServiceCards />
    <section className="agri-section border-y border-[#E5DEC9] bg-[#FAF7F2]"><RevealOnScroll className="agri-wrap"><Journey /></RevealOnScroll></section>
    <section id="upcoming-products" className="agri-section scroll-mt-24 border-b border-[#E5DEC9] bg-[#FAF7F2]"><RevealOnScroll className="agri-wrap"><SectionTitle kicker={t(text('अभ्यासातून प्रत्यक्ष फार्मकडे', 'अध्ययन से वास्तविक फार्म तक', 'FROM RESEARCH TO THE FARM'))} title={t(text('आगामी प्रकल्प — प्रत्यक्ष फार्म उत्पादने', 'आगामी परियोजना — फार्म उत्पाद', 'Upcoming projects — real farm products'))} description={t(text('देशी कोंबड्या, शुद्ध अंडी आणि निरोगी पिल्ले. सर्व उत्पादने लवकरच येत आहेत.', 'देशी मुर्गियाँ, शुद्ध अंडे और स्वस्थ चूज़े। सभी उत्पाद जल्द आएंगे।', 'Desi chickens, pure eggs and healthy chicks. All products are coming soon.'))} /><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></RevealOnScroll></section>
    <FreshEggsOrderSection />
    <section className="agri-section bg-[#FAF7F2]"><RevealOnScroll className="agri-wrap"><Founder /></RevealOnScroll></section>
    <section className="agri-section border-t border-[#E5DEC9] bg-[#FAF7F2]"><RevealOnScroll className="agri-wrap max-w-4xl"><SectionTitle title={t(text('तुमचे प्रश्न. स्पष्ट उत्तरे.', 'आपके सवाल। स्पष्ट जवाब।', 'Your questions. Clear answers.'))} /><FaqList /></RevealOnScroll></section>
  </>;
}
