import { Link } from "@tanstack/react-router";
import { Eye, ShieldCheck, Sprout, Target, Compass } from "lucide-react";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { APP_SITE_URL } from "@/lib/site";
import farmPhoto from "@/assets/hero-desi-poultry.jpg";

export function AboutShowcase({ id = "about" }: { id?: string }) {
  const t = useT();

  const pillars = [
    {
      icon: Sprout,
      title: text("सोपेपणा", "सरलता", "Simplicity"),
      desc: text(
        "अंगठ्याच्या एका स्पर्शात रोजची अंडी, खाद्य, खर्च आणि पक्ष्यांची नोंद — कोणत्याही गुंतागुंतीशिवाय आणि स्वतःच्या भाषेत.",
        "अंगूठे के एक स्पर्श में रोज़ाना अंडे, फ़ीड, खर्च और पक्षियों की प्रविष्टि — बिना किसी झंझट के अपनी भाषा में।",
        "Log daily eggs, feed, expenses and flocks with a single tap — without complexity, in your own language.",
      ),
    },
    {
      icon: Eye,
      title: text("पारदर्शकता", "पारदर्शिता", "Transparency"),
      desc: text(
        "विक्री, प्रत्यक्ष वसुली, ग्राहकांची उधारी बाकी आणि पुरवठादारांचे देणे स्पष्टपणे वेगळे दिसते; कोणताही छुपा खर्च नाही.",
        "बिक्री, वास्तविक वसूली, ग्राहक उधार और सप्लायर देय स्पष्ट रूप से अलग दिखते हैं; कोई छिपा खर्च नहीं।",
        "Sales, actual collections, customer dues and supplier payables stay clearly separated with no hidden costs.",
      ),
    },
    {
      icon: ShieldCheck,
      title: text("विश्वास आणि सुरक्षितता", "विश्वास और सुरक्षा", "Trust & security"),
      desc: text(
        "शेतकऱ्याचा डेटा सुरक्षित राहतो, इंटरनेट नसतानाही ऑफलाईन काम चालते आणि गरज पडल्यास डेटा बॅकअप घेता येतो.",
        "किसान का डेटा सुरक्षित रहता है, बिना इंटरनेट के भी ऑफ़लाइन काम चलता है और ज़रूरत पड़ने पर बैकअप लिया जा सकता है।",
        "Farmer data stays protected, works offline without internet, and can be backed up whenever needed.",
      ),
    },
  ];

  return (
    <section
      id={id}
      className="scroll-mt-20 border-y border-[#F4C95D]/20 bg-[#0D2B1D] py-14 text-[#FAF7F0] sm:py-20"
    >
      <div className="agri-wrap space-y-12 sm:space-y-16">
        {/* 1. Top Intro Block */}
        <RevealOnScroll className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#F4C95D] sm:text-sm">
              {t(
                text(
                  "— आमच्याबद्दल · GavRan Farm",
                  "— हमारे बारे में · GavRan Farm",
                  "— About Us · GavRan Farm",
                ),
              )}
            </p>
            <h2 className="mt-3 text-3xl leading-[1.25] font-bold text-[#FAF7F0] sm:text-4xl lg:text-[2.6rem] [text-wrap:balance]">
              {t(
                text(
                  "मातीचा सुगंध आणि तंत्रज्ञानाची साथ — प्रत्येक शेतकऱ्यासाठी",
                  "मिट्टी की सुगंध और तकनीक का साथ — हर किसान के लिए",
                  "Rooted in the soil, guided by technology — for every farmer",
                ),
              )}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF7F0]/85 sm:text-lg">
              {t(
                text(
                  "GavRan Farm ही ग्रामीण महाराष्ट्रातील शेतकऱ्यांच्या अनुभवातून उभी राहिलेली चळवळ आहे. अस्सल गावरान कोंबडीपालन योग्य माहिती, शिस्तबद्ध व्यवस्थापन आणि अचूक हिशोबासह केल्यास ते कुटुंबासाठी मजबूत उत्पन्नाचे साधन बनू शकते — हाच आमचा ठाम विश्वास आहे.",
                  "GavRan Farm ग्रामीण महाराष्ट्र के किसानों के अनुभव से खड़ी एक पहल है। सही जानकारी, अनुशासित प्रबंधन और सटीक हिसाब से किया गया देशी मुर्गीपालन परिवार के लिए मजबूत आय का साधन बन सकता है — यही हमारा विश्वास है।",
                  "GavRan Farm is a movement born from the real experience of farmers in rural Maharashtra. We firmly believe authentic desi poultry farming, backed by right knowledge, disciplined management and accurate accounts, can build strong family income.",
                ),
              )}
            </p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#F4C95D] sm:text-base">
              <span>
                {t(
                  text(
                    "📍 मु. पो. वाडीकोतावडे, ता. पाटण, जिल्हा सातारा",
                    "📍 मु. पो. वाडीकोतावडे, ता. पाटण, जिला सातारा",
                    "📍 At Post Wadikotawade, Tal. Patan, Dist. Satara",
                  ),
                )}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <a
                href={APP_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#F4C95D] px-6 text-sm font-bold text-[#0D2B1D] shadow-soft transition-all hover:brightness-105 sm:text-base"
              >
                <span>{t(text("स्मार्ट ट्रॅकर ॲप ↗", "स्मार्ट ट्रैकर ऐप ↗", "Smart Tracker App ↗"))}</span>
              </a>
              <Link
                to="/plans"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-[#F4C95D]/65 bg-transparent px-6 text-sm font-semibold text-[#FAF7F0] transition-colors hover:bg-[#16422D] sm:text-base"
              >
                <span>{t(text("eBook व PRO प्लॅन्स", "eBook व PRO प्लान", "eBook & PRO Plans"))}</span>
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-[#F4C95D]/35 bg-[#16422D] shadow-lift">
            <img
              src={farmPhoto}
              alt={t(
                text(
                  "मुक्त संचार गावरान कोंबड्या, कोंबडा आणि पिल्ले",
                  "मुक्त-संचार देशी मुर्गियाँ, मुर्गा और चूज़े",
                  "Free-range desi hens, rooster and chicks",
                ),
              )}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-[62%_35%]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D2B1D]/60 via-transparent to-transparent"
              aria-hidden="true"
            />
          </div>
        </RevealOnScroll>

        {/* 2. Our Journey Block */}
        <RevealOnScroll className="rounded-2xl border border-[#F4C95D]/25 bg-[#16422D] p-6 shadow-soft sm:p-9">
          <p className="text-xs font-bold tracking-wide text-[#F4C95D] sm:text-sm">
            {t(
              text(
                "— आमचा प्रवास · वाडीकोतावडे ते डिजिटल फार्म",
                "— हमारी यात्रा · वाडीकोतावडे से डिजिटल फार्म",
                "— Our Journey · Wadikotawade to Digital Farm",
              ),
            )}
          </p>
          <h3 className="mt-2.5 max-w-3xl text-2xl leading-snug font-bold text-[#FAF7F0] sm:text-3xl [text-wrap:balance]">
            {t(
              text(
                "शेतकऱ्यांची मेहनत आणि पारंपरिक गावरान कुक्कुटपालनाला आधुनिक तंत्रज्ञानाची जोड",
                "किसानों की मेहनत और पारंपरिक देशी पोल्ट्री को आधुनिक तकनीक का साथ",
                "Uniting farmers’ hard work and traditional desi poultry with modern technology",
              ),
            )}
          </h3>
          <div className="mt-5 grid gap-5 text-base leading-relaxed text-[#FAF7F0]/85 md:grid-cols-2 md:gap-8">
            <p>
              {t(
                text(
                  "गावरान कोंबडीपालन हे ग्रामीण कुटुंबांच्या स्वावलंबनाचे महत्त्वाचे साधन आहे. पण अंडी उत्पादन, खाद्य खर्च, लसीकरण तारखा आणि उधारी हिशोब वहीत हरवल्यामुळे अनेक शेतकऱ्यांचा नफा समजत नव्हता. हीच अडचण ओळखून सातारा जिल्ह्यातील पाटण तालुक्यातून GavRan Farm ची सुरुवात झाली.",
                  "देशी मुर्गीपालन ग्रामीण परिवारों की आत्मनिर्भरता का महत्वपूर्ण साधन है। लेकिन अंडे उत्पादन, फ़ीड खर्च, टीकाकरण तारीखें और उधार हिसाब बही में खो जाने से कई किसानों को असली लाभ समझ नहीं आता था। इसी चुनौती को पहचानकर सतारा जिले के पाटण तालुका से GavRan Farm की शुरुआत हुई।",
                  "Desi poultry farming is a cornerstone of rural self-reliance. Yet with egg counts, feed costs, vaccination dates and credit accounts lost in paper notebooks, many farmers struggled to see their true profit. Recognizing this need, GavRan Farm began in Patan taluka of Satara district.",
                ),
              )}
            </p>
            <p>
              {t(
                text(
                  "प्रत्यक्ष शेडमधील अनुभव, लहान-मोठ्या शेतकऱ्यांशी संवाद आणि तंत्रज्ञानाची सोपी मांडणी एकत्र आणून आम्ही 15 धड्यांची मराठी मार्गदर्शिका व ऑफलाईन-चालणारा Smart Tracker तयार केला आहे — जेणेकरून गावातील प्रत्येक शेतकरी आत्मविश्वासाने नफ्याचा व्यवसाय उभारू शकेल.",
                  "शेड का प्रत्यक्ष अनुभव, छोटे-बड़े किसानों से संवाद और आसान तकनीक को मिलाकर हमने 15 अध्यायों की मराठी मार्गदर्शिका और ऑफ़लाइन चलने वाला Smart Tracker बनाया है — ताकि गाँव का हर किसान आत्मविश्वास से लाभदायक व्यवसाय खड़ा कर सके।",
                  "Combining hands-on shed experience, conversations with small and large farmers, and simple technology, we built a 15-chapter Marathi guidebook and an offline-ready Smart Tracker — so every village farmer can build a profitable business with confidence.",
                ),
              )}
            </p>
          </div>
        </RevealOnScroll>

        {/* 3. Mission & Vision (2 Side-by-Side Cards) */}
        <RevealOnScroll className="grid gap-5 md:grid-cols-2 md:gap-6">
          <article className="card-lift-glow rounded-2xl border border-[#F4C95D]/30 bg-[#16422D] p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl border border-[#F4C95D]/45 bg-[#0D2B1D] text-[#F4C95D]">
              <Target className="size-5" />
            </span>
            <h3 className="mt-4 text-2xl font-bold text-[#F4C95D]">
              {t(text("आमचे ध्येय", "हमारा लक्ष्य", "Our Mission"))}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#FAF7F0]/85">
              {t(
                text(
                  "शेतकऱ्यांना त्यांच्या स्वतःच्या मराठी भाषेत अशी सोपी डिजिटल साधने आणि अचूक मार्गदर्शन देणे, ज्यामुळे रोजचा हिशोब, लसीकरण व नफा-तोटा क्षणात समजेल.",
                  "किसानों को उनकी अपनी मराठी भाषा में ऐसे सरल डिजिटल उपकरण और सटीक मार्गदर्शन देना, जिससे रोज़ का हिसाब, टीकाकरण और लाभ-हानि तुरंत समझ में आए।",
                  "To equip farmers with simple digital tools and accurate guidance in Marathi so daily accounts, vaccinations and profit-loss are clear in seconds.",
                ),
              )}
            </p>
          </article>

          <article className="card-lift-glow rounded-2xl border border-[#F4C95D]/30 bg-[#16422D] p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-xl border border-[#F4C95D]/45 bg-[#0D2B1D] text-[#F4C95D]">
              <Compass className="size-5" />
            </span>
            <h3 className="mt-4 text-2xl font-bold text-[#F4C95D]">
              {t(text("आमचे स्वप्न", "हमारा सपना", "Our Vision"))}
            </h3>
            <p className="mt-2.5 text-base leading-relaxed text-[#FAF7F0]/85">
              {t(
                text(
                  "गावातील तरुणांसाठी व महिला बचत गटांसाठी गावरान कुक्कुटपालनातून आधुनिक, सन्मानाची आणि शाश्वत उद्योजकतेची संधी निर्माण करणे.",
                  "गाँव के युवाओं और महिला बचत समूहों के लिए देशी मुर्गीपालन से आधुनिक, सम्मानजनक और स्थायी उद्यमिता के अवसर बनाना।",
                  "To create modern, dignified and sustainable entrepreneurship opportunities in desi poultry farming for rural youth and women self-help groups.",
                ),
              )}
            </p>
          </article>
        </RevealOnScroll>

        {/* 4. Brand Declaration Banner (Centered Gold Border Card) */}
        <RevealOnScroll className="rounded-2xl border-2 border-[#F4C95D]/70 bg-[#16422D]/90 px-6 py-8 text-center shadow-lift sm:px-10 sm:py-10">
          <p className="inline-flex items-center gap-1.5 rounded-full border border-[#F4C95D]/40 bg-[#0D2B1D] px-4 py-1 text-xs font-bold text-[#F4C95D] sm:text-sm">
            {t(text("🧡 ब्रँड घोषणा", "🧡 ब्रांड घोषणा", "🧡 Brand Declaration"))}
          </p>
          <blockquote className="mx-auto mt-4 max-w-3xl text-2xl leading-snug font-bold text-[#FAF7F0] sm:text-4xl [text-wrap:balance]">
            “
            {t(
              text(
                "पाटणच्या मातीचा अस्सल गावरान ठेवा.",
                "पाटण की मिट्टी की असली देशी धरोहर।",
                "The authentic desi heritage of Patan’s soil.",
              ),
            )}
            ”
          </blockquote>
          <p className="mt-3 text-sm font-semibold text-[#F4C95D] sm:text-base">
            — GavRan Farm: Learn. Grow. Succeed.
          </p>
        </RevealOnScroll>

        {/* 5. GavRan Farm चा दृष्टिकोन (3 Cards) */}
        <RevealOnScroll>
          <div className="mb-6 text-center sm:mb-8">
            <p className="text-xs font-bold tracking-wide text-[#F4C95D] sm:text-sm">
              {t(text("— आमचे वचन", "— हमारा वादा", "— Our Promise"))}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-[#FAF7F0] sm:text-3xl">
              {t(
                text(
                  "GavRan Farm चा दृष्टिकोन",
                  "GavRan Farm का दृष्टिकोण",
                  "The GavRan Farm Approach",
                ),
              )}
            </h3>
          </div>
          <div className="grid gap-5 md:grid-cols-3 md:gap-6">
            {pillars.map((item) => (
              <article
                key={item.title.en}
                className="card-lift-glow flex h-full flex-col rounded-2xl border border-[#F4C95D]/25 bg-[#16422D] p-6"
              >
                <span className="flex size-10 items-center justify-center rounded-xl border border-[#F4C95D]/45 bg-[#0D2B1D] text-[#F4C95D]">
                  <item.icon className="size-5" />
                </span>
                <h4 className="mt-4 text-xl font-bold text-[#F4C95D]">{t(item.title)}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#FAF7F0]/85 sm:text-base">
                  {t(item.desc)}
                </p>
              </article>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
