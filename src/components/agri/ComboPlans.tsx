import { ArrowUpRight, BookOpen, Check, CreditCard, LogIn, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import { FARM_OFFER, MONTHLY_PLAN_PAYMENT_URL, YEARLY_PLAN_PAYMENT_URL, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/site';

export function ComboPlans() {
  const t = useT();
  const steps = [
    { icon: CreditCard, title: text('प्लॅन निवडा', 'प्लान चुनें', 'Choose your plan'), description: text('प्लॅन निवडा आणि Razorpay वर सुरक्षित पेमेंट पूर्ण करा.', 'प्लान चुनें और Razorpay पर सुरक्षित भुगतान करें।', 'Choose a plan and complete secure payment on Razorpay.') },
    { icon: LogIn, title: text('WhatsApp वर पावती पाठवा', 'WhatsApp पर रसीद भेजें', 'Send your receipt on WhatsApp'), description: text('पेमेंटची पावती +91 9185266472 या WhatsApp क्रमांकावर पाठवा. Smart Tracker ॲप लगेच सक्रिय करण्यासाठी आमची टीम मदत करेल; वार्षिक प्लॅनमध्ये मोफत ई-बुकही पाठवले जाईल.', 'भुगतान की रसीद +91 9185266472 के WhatsApp नंबर पर भेजें। हमारी टीम Smart Tracker ऐप तुरंत सक्रिय करने में मदद करेगी; वार्षिक प्लान में मुफ़्त ई-बुक भी भेजी जाएगी।', 'Send your payment receipt to +91 9185266472 on WhatsApp. Our team will help activate the Smart Tracker app immediately; annual-plan customers also receive the free e-book.') },
    { icon: BookOpen, title: text('PRO प्रवेश व ई-बुक मिळवा', 'PRO एक्सेस और ई-बुक पाएं', 'Get PRO access & your e-book'), description: text('पावती नोंदवल्यानंतर Farm Login सुरू करा. वार्षिक प्लॅनचे मोफत ई-बुक WhatsApp वर मिळवा.', 'रसीद दर्ज होने के बाद Farm Login शुरू करें। वार्षिक प्लान की मुफ़्त ई-बुक WhatsApp पर पाएं।', 'Start Farm Login once your receipt is recorded. Annual-plan customers receive the free e-book on WhatsApp.') },
  ];
  return (
    <div>
      <div className="grid items-start gap-10 lg:grid-cols-[.7fr_1.3fr]">
        <div className="text-forest-foreground">
          <p className="agri-kicker">{t(text('स्मार्ट फार्म. स्पष्ट प्लॅन्स.', 'स्मार्ट फार्म। स्पष्ट प्लान।', 'SMART FARM. SIMPLE PLANS.'))}</p>
          <h2 className="mt-3 text-4xl leading-tight">{t(text('तुमच्या प्रगतीसाठी योग्य प्लॅन', 'आपकी प्रगति के लिए सही प्लान', 'A plan for your next chapter'))}</h2>
          <p className="mt-5 text-forest-foreground/75">{t(text('बॅचपासून नफा-तोट्यापर्यंत — तुमच्या फार्मच्या नोंदी एकाच ठिकाणी.', 'बैच से लाभ-हानि तक — फार्म के रिकॉर्ड एक जगह।', 'From batches to profit and loss — your farm records in one place.'))}</p>
          <div className="mt-6 flex items-center gap-2 text-gold"><ShieldCheck className="size-5"/><span className="font-bold">{t(text('१५ दिवस मोफत चाचणी', '15 दिन मुफ़्त ट्रायल', '15-day free trial'))}</span></div>
          <p className="mt-3 text-sm text-forest-foreground/70">{t(text('ग्रँड लाँच · १ जानेवारी २०२७', 'ग्रैंड लॉन्च · 1 जनवरी 2027', 'Grand launch · 1 January 2027'))}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {(['monthly', 'yearly'] as const).map((plan) => {
            const isYearly = plan === 'yearly';
            return (
              <article
                key={plan}
                className={`card-lift-glow relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-[#FAF7F2] backdrop-blur-md sm:p-7 ${
                  isYearly
                    ? 'pro-plan-card-featured border-gold/75'
                    : 'pro-plan-card border-gold/35'
                }`}
              >
                <div>
                  <div className="min-h-8">
                    {isYearly ? (
                      <span className="inline-block rounded-full border border-gold/60 bg-gold px-3 py-1 text-xs font-bold text-gold-foreground shadow-soft">
                        {t(text('🔥 सर्वोत्तम ऑफर (Combo)', '🔥 सर्वश्रेष्ठ ऑफर (Combo)', '🔥 BEST OFFER · COMBO'))}
                      </span>
                    ) : (
                      <span className="inline-block rounded-full border border-gold/45 bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
                        {t(text('लवचिक मासिक प्लॅन', 'लचीला मासिक प्लान', 'FLEXIBLE MONTHLY PLAN'))}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-2xl font-bold text-[#FAF7F2]">
                    {isYearly ? t(text('वार्षिक PRO प्लॅन', 'वार्षिक PRO प्लान', 'Annual PRO Plan')) : t(text('मासिक PRO प्लॅन', 'मासिक PRO प्लान', 'Monthly PRO Plan'))}
                  </h3>

                  <p className="mt-3 text-4xl font-extrabold text-gold tabular-nums">
                    ₹{FARM_OFFER[plan]}
                    <span className="ml-1.5 text-sm font-medium text-[#FAF7F2]/75">
                      / {isYearly ? t(text('वर्ष', 'वर्ष', 'year')) : t(text('महिना', 'महीना', 'month'))}
                    </span>
                  </p>

                  <p className="mt-5 flex items-start gap-2 text-sm text-[#FAF7F2]/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                    <span>{t(text('बॅच, अंडी, खाद्य, लसीकरण आणि हिशोब', 'बैच, अंडे, फ़ीड, टीकाकरण और हिसाब', 'Batches, eggs, feed, vaccination & accounts'))}</span>
                  </p>

                  {isYearly && (
                    <div className="mt-4 rounded-xl border border-gold/35 bg-[#0C2018]/75 p-3.5 text-sm font-semibold leading-relaxed text-[#FAF7F2]">
                      <span className="mb-1 block text-xs font-bold text-gold">
                        {t(text('मोफत बोनस समाविष्ट', 'मुफ़्त बोनस शामिल', 'FREE BONUS INCLUDED'))}
                      </span>
                      {t(text(
                        '₹99 चे ई-बुक मोफत! वार्षिक PRO प्लॅन (₹799 / वर्ष) घ्या आणि ₹99 (₹199 वर 50% OFF) चे १५-धड्यांचे (५० पानांचे) गावरान कुक्कुटपालन ई-बुक पूर्णपणे मोफत मिळवा!',
                        '₹99 की ई-बुक मुफ़्त! वार्षिक PRO प्लान (₹799 / वर्ष) लें और ₹99 की 15-अध्याय (50 पेज) वाली देशी पोल्ट्री ई-बुक बिल्कुल मुफ़्त पाएं!',
                        'Free ₹99 e-book! Get the ₹799/year Annual PRO Plan and receive the ₹99, 15-chapter, 50-page desi poultry e-book completely free!',
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  asChild
                  variant={isYearly ? 'gold' : 'outline'}
                  size="lg"
                  className={
                    isYearly
                      ? 'mt-7 w-full font-bold shadow-soft'
                      : 'mt-7 w-full border-gold/60 bg-gold/15 font-bold text-gold hover:bg-gold hover:text-gold-foreground'
                  }
                >
                  <a
                    href={isYearly ? YEARLY_PLAN_PAYMENT_URL : MONTHLY_PLAN_PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {isYearly
                        ? t(text('वार्षिक PRO प्लॅन निवडा (₹799 / वर्ष)', 'वार्षिक PRO प्लान चुनें (₹799 / वर्ष)', 'Choose Annual PRO (₹799 / yr)'))
                        : t(text('मासिक PRO प्लॅन निवडा (₹99 / महिना)', 'मासिक PRO प्लान चुनें (₹99 / महीना)', 'Choose Monthly PRO (₹99 / mo)'))}
                    </span>
                    <ArrowUpRight />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
      <div className="mt-12 border-t border-forest-foreground/20 pt-9 text-forest-foreground">
        <h3 className="text-2xl">{t(text('पेमेंटनंतर ॲप कसे सुरू करावे?', 'भुगतान के बाद ऐप कैसे शुरू करें?', 'How do I start after payment?'))}</h3>
        <ol className="mt-7 grid gap-7 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title.en} className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded border border-gold/50 text-gold">
                <step.icon className="size-5"/>
              </span>
              <div>
                <p className="text-xs font-bold text-gold">{t(text('पायरी', 'चरण', 'STEP'))} {index + 1}</p>
                <h4 className="mt-1 font-bold">{t(step.title)}</h4>
                <p className="mt-2 text-sm leading-relaxed text-forest-foreground/75">{t(step.description)}</p>
              </div>
            </li>
          ))}
        </ol>
        <a href={whatsappLink()} className="mt-7 inline-block text-sm text-gold">{t(text('मदत', 'मदद', 'Support'))}: {WHATSAPP_DISPLAY}</a>
      </div>
    </div>
  );
}
