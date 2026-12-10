import { ArrowUpRight, BookOpen, Check, CreditCard, LogIn, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { text } from '@/lib/agri-content';
import { useT } from '@/lib/i18n';
import { FARM_OFFER, MONTHLY_PLAN_PAYMENT_URL, YEARLY_PLAN_PAYMENT_URL, WHATSAPP_DISPLAY, whatsappLink } from '@/lib/site';

export function ComboPlans() {
  const t = useT();
  const steps = [
    {
      icon: CreditCard,
      title: text('प्लॅन निवडा', 'प्लान चुनें', 'Choose your plan'),
      description: text(
        'प्लॅन निवडा आणि Razorpay वर सुरक्षित पेमेंट पूर्ण करा.',
        'प्लान चुनें और Razorpay पर सुरक्षित भुगतान करें।',
        'Choose a plan and complete secure payment on Razorpay.',
      ),
    },
    {
      icon: LogIn,
      title: text('WhatsApp वर पावती पाठवा', 'WhatsApp पर रसीद भेजें', 'Send receipt on WhatsApp'),
      description: text(
        'पेमेंटची पावती +91 9185266472 वर पाठवा; आमची टीम लगेच ॲप सक्रिय करेल.',
        'भुगतान की रसीद +91 9185266472 पर भेजें; टीम तुरंत ऐप सक्रिय करेगी।',
        'Send receipt to +91 9185266472; our team activates your app right away.',
      ),
    },
    {
      icon: BookOpen,
      title: text('PRO प्रवेश व ई-बुक मिळवा', 'PRO एक्सेस और ई-बुक पाएं', 'Get PRO & free e-book'),
      description: text(
        'Farm Login सुरू करा. वार्षिक प्लॅनसोबत ₹99 चे ई-बुक WhatsApp वर मोफत मिळेल.',
        'Farm Login शुरू करें। वार्षिक प्लान के साथ ₹99 की ई-बुक WhatsApp पर मुफ़्त मिलेगी।',
        'Start Farm Login. Annual plan includes the ₹99 e-book free on WhatsApp.',
      ),
    },
  ];

  return (
    <div className="mx-auto max-w-5xl">
      {/* Compact Header */}
      <div className="mx-auto mb-5 max-w-2xl text-center text-forest-foreground sm:mb-6">
        <p className="agri-kicker">
          {t(text('स्मार्ट फार्म. स्पष्ट प्लॅन्स.', 'स्मार्ट फार्म। स्पष्ट प्लान।', 'SMART FARM. SIMPLE PLANS.'))}
        </p>
        <h2 className="mt-1.5 text-3xl leading-tight text-[#FAF7F2] sm:text-4xl [text-wrap:balance]">
          {t(text('तुमच्या प्रगतीसाठी योग्य प्लॅन', 'आपकी प्रगति के लिए सही प्लान', 'A plan for your next chapter'))}
        </h2>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-forest-foreground/80 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
            <ShieldCheck className="size-4" />
            {t(text('15 दिवस मोफत चाचणी', '15 दिन मुफ़्त ट्रायल', '15-day free trial'))}
          </span>
          <span aria-hidden="true" className="text-forest-foreground/40">·</span>
          <span>{t(text('ग्रँड लाँच: 1 जानेवारी 2027', 'ग्रैंड लॉन्च: 1 जनवरी 2027', 'Grand launch: 1 January 2027'))}</span>
        </div>
      </div>

      {/* Structured Light Container with Side-by-Side Light Pricing Cards */}
      <div className="rounded-2xl border border-[#E5DEC9] bg-[#FAF7F2] p-4 text-card-foreground shadow-lift sm:p-6">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {(['monthly', 'yearly'] as const).map((plan) => {
            const isYearly = plan === 'yearly';
            return (
              <article
                key={plan}
                className={`card-lift-glow flex flex-col justify-between rounded-xl bg-white p-5 sm:p-6 ${
                  isYearly
                    ? 'border-2 border-gold shadow-soft'
                    : 'border border-[#E5DEC9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                        isYearly
                          ? 'bg-gold text-gold-foreground'
                          : 'border border-[#E5DEC9] bg-[#F3EDE2] text-primary'
                      }`}
                    >
                      {isYearly
                        ? t(text('🔥 सर्वोत्तम ऑफर (Combo)', '🔥 सर्वश्रेष्ठ ऑफर (Combo)', '🔥 BEST OFFER · COMBO'))
                        : t(text('लवचिक मासिक प्लॅन', 'लचीला मासिक प्लान', 'FLEXIBLE MONTHLY'))}
                    </span>
                  </div>

                  <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E5DEC9] pb-3.5">
                    <h3 className="text-xl font-bold text-primary sm:text-2xl">
                      {isYearly
                        ? t(text('वार्षिक PRO', 'वार्षिक PRO', 'Annual PRO'))
                        : t(text('मासिक PRO', 'मासिक PRO', 'Monthly PRO'))}
                    </h3>
                    <p className="text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
                      ₹{FARM_OFFER[plan]}
                      <span className="ml-1 text-sm font-medium text-muted-foreground">
                        / {isYearly ? t(text('वर्ष', 'वर्ष', 'year')) : t(text('महिना', 'महीना', 'month'))}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-3.5 space-y-2 text-sm text-foreground/85">
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        {t(text('बॅच, अंडी, खाद्य, लसीकरण आणि हिशोब', 'बैच, अंडे, फ़ीड, टीकाकरण और हिसाब', 'Batches, eggs, feed, vaccination & accounts'))}
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>
                        {t(text('मोबाईल व लॅपटॉपवर 24x7 सुरक्षित नोंदी', 'मोबाइल व लैपटॉप पर 24x7 सुरक्षित रिकॉर्ड', 'Secure 24x7 records on mobile & laptop'))}
                      </span>
                    </li>
                  </ul>

                  {isYearly && (
                    <div className="mt-3.5 rounded-lg border border-gold/50 bg-[#FDF8EC] px-3.5 py-2.5 text-xs leading-relaxed text-primary sm:text-sm">
                      <span className="font-bold text-[#9A6B19]">
                        {t(text('मोफत बोनस: ', 'मुफ़्त बोनस: ', 'FREE BONUS: '))}
                      </span>
                      {t(text(
                        '₹99 चे 15-धड्यांचे (50 पानांचे) गावरान कुक्कुटपालन ई-बुक पूर्णपणे मोफत!',
                        '₹99 की 15-अध्याय (50 पेज) वाली देशी पोल्ट्री ई-बुक बिल्कुल मुफ़्त!',
                        '₹99, 15-chapter, 50-page desi poultry e-book included completely free!',
                      ))}
                    </div>
                  )}
                </div>

                <Button
                  asChild
                  variant={isYearly ? 'gold' : 'farm'}
                  size="lg"
                  className="mt-5 w-full font-bold shadow-soft"
                >
                  <a
                    href={isYearly ? YEARLY_PLAN_PAYMENT_URL : MONTHLY_PLAN_PAYMENT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      {isYearly
                        ? t(text('वार्षिक PRO निवडा (₹799 / वर्ष)', 'वार्षिक PRO चुनें (₹799 / वर्ष)', 'Choose Annual PRO (₹799 / yr)'))
                        : t(text('मासिक PRO निवडा (₹99 / महिना)', 'मासिक PRO चुनें (₹99 / महीना)', 'Choose Monthly PRO (₹99 / mo)'))}
                    </span>
                    <ArrowUpRight />
                  </a>
                </Button>
              </article>
            );
          })}
        </div>

        {/* Compact 3-Step Activation Footer Strip */}
        <div className="mt-5 border-t border-[#E5DEC9] pt-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-bold text-primary sm:text-lg">
              {t(text('पेमेंटनंतर ॲप कसे सुरू करावे?', 'भुगतान के बाद ऐप कैसे शुरू करें?', 'How do I start after payment?'))}
            </h3>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-primary underline underline-offset-4 hover:text-gold sm:text-sm">
              {t(text('मदत', 'मदद', 'Support'))}: {WHATSAPP_DISPLAY}
            </a>
          </div>
          <ol className="grid gap-3 md:grid-cols-3 md:gap-4">
            {steps.map((step, index) => (
              <li key={step.title.en} className="flex items-start gap-3 rounded-xl border border-[#E5DEC9] bg-white/80 p-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-gold/50 bg-[#FDF8EC] text-primary">
                  <step.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#9A6B19]">{t(text('पायरी', 'चरण', 'STEP'))} {index + 1}</p>
                  <h4 className="text-sm font-bold text-primary">{t(step.title)}</h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{t(step.description)}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
