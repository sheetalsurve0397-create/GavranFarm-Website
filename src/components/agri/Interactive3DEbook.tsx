import { ArrowRight, BookOpen, Check, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import { usePaymentModal } from "@/components/agri/PaymentModalProvider";

const TOTAL_STATES = 5; // 0 = Cover, 1 = Index, 2 = Chapter 1, 3 = Key Guides, 4 = Final Offer Page

export function Interactive3DEbook() {
  const t = useT();
  const { openPayment } = usePaymentModal();
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [page, setPage] = useState(0);
  const [inView, setInView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isAutoActive = inView && !isHovered && !manualPaused && !reducedMotion;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Show cover clearly for 2.5s when entering view, then flip pages every 2s and loop cleanly
  useEffect(() => {
    if (!isAutoActive) return;
    const delayMs = page === 0 ? 2500 : 2000;
    const timer = window.setTimeout(() => {
      setPage((prev) => (prev + 1) % TOTAL_STATES);
    }, delayMs);
    return () => window.clearTimeout(timer);
  }, [isAutoActive, page]);

  const handleManualStep = (nextPage: number) => {
    setManualPaused(true);
    setPage(Math.max(0, Math.min(TOTAL_STATES - 1, nextPage)));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setManualPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36) {
      if (dx < 0) {
        handleManualStep(page < TOTAL_STATES - 1 ? page + 1 : 0);
      } else {
        handleManualStep(page > 0 ? page - 1 : TOTAL_STATES - 1);
      }
    }
  };

  const stepLabels = [
    text("मुखपृष्ठ", "मुखपृष्ठ", "Cover"),
    text("अनुक्रमणिका", "अनुक्रमणिका", "Index"),
    text("धडा 1", "अध्याय 1", "Chapter 1"),
    text("मुख्य मुद्दे", "मुख्य बिंदु", "Highlights"),
    text("संपूर्ण ई-बुक", "पूरी ई-बुक", "Full E-book"),
  ];

  // Desktop centers the closed cover with translateX(-25%) and centers the open 2-page spread with translateX(0%)
  const desktopShiftClass =
    page === 0
      ? "sm:[transform:translateX(-25%)_rotateY(-6deg)]"
      : "sm:[transform:translateX(0%)_rotateX(2deg)]";

  const leafTransform = (i: number) => {
    const zOffset = (4 - i) * 3;
    if (i < page) {
      return `rotateY(${-179 + i * 0.5}deg) translateZ(${zOffset}px)`;
    }
    return `rotateY(${i * 0.25}deg) translateZ(${zOffset}px)`;
  };

  const leafZIndex = (i: number) => (i < page ? 10 + i : 40 - i);
  const leafVisible = (i: number) => Math.abs(i - page) <= 1;

  return (
    <div
      ref={stageRef}
      className="flex flex-col items-center select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 3D Book Stage */}
      <div className="ebook-3d-stage relative flex w-full justify-center py-3">
        <div
          className={`ebook-3d-book h-[346px] w-[248px] sm:h-[322px] sm:w-[440px] lg:h-[346px] lg:w-[472px] ${desktopShiftClass}`}
        >
          {/* Base Back Cover / Final Opened Page (Page 4) */}
          <div
            onClick={() => {
              if (page !== 4) {
                setManualPaused(true);
              }
            }}
            style={{
              zIndex: 1,
              transform: "translateZ(-4px)",
            }}
            className={`ebook-3d-paper absolute inset-y-0 right-0 left-0 flex flex-col justify-between rounded-r-xl border border-[#D99B26]/70 p-4 shadow-[0_22px_45px_-16px_rgba(12,33,24,0.45)] transition-opacity duration-300 sm:left-1/2 sm:w-1/2 sm:p-5 ${
              page < 3 ? "opacity-0" : ""
            } ${page === 4 ? "pointer-events-auto" : "pointer-events-none"}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#D99B26]/30 pb-2">
                <span className="text-[11px] font-bold tracking-wide text-[#D99B26]">
                  {t(text("पान 150+ · अंतिम ऑफर", "पेज 150+ · अंतिम ऑफर", "Page 150+ · Full Guide"))}
                </span>
                <span className="rounded bg-[#0D2B1D] px-2 py-0.5 text-[10px] font-bold text-[#E8C57B]">
                  50% OFF
                </span>
              </div>
              <h4 className="mt-3 text-base font-bold leading-snug text-[#0D2B1D] sm:text-lg">
                {t(
                  text(
                    "संपूर्ण 50 धडे आणि 150+ पाने आजच मिळवा",
                    "पूरे 50 अध्याय और 150+ पेज आज ही प्राप्त करें",
                    "Unlock all 50 chapters & 150+ pages",
                  ),
                )}
              </h4>
              <ul className="mt-3 space-y-1.5 text-xs text-[#11291E]/85">
                {[
                  text(
                    "कमी खर्चात शेड बांधणी व नियोजन",
                    "कम खर्च में शेड निर्माण",
                    "Low-cost shed & layout plan",
                  ),
                  text(
                    "1 ते 30 दिवस पिल्लांचे ब्रूडिंग",
                    "1 से 30 दिन चूज़ों की देखभाल",
                    "1–30 day brooding checklist",
                  ),
                  text(
                    "संपूर्ण लसीकरण व नफा-तोटा हिशोब",
                    "संपूर्ण टीकाकरण और हिसाब",
                    "Full vaccination & profit guide",
                  ),
                ].map((item) => (
                  <li key={item.en} className="flex items-start gap-1.5">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-[#D99B26]" />
                    <span>{t(item)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-3 rounded-lg border border-[#D99B26]/45 bg-[#F3EDE2] p-3">
              <div className="mb-2 flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#0D2B1D]">
                  {t(text("ई-बुक किंमत:", "ई-बुक कीमत:", "E-book price:"))}
                </span>
                <span className="text-sm font-extrabold text-[#0D2B1D] tabular-nums">
                  <s className="mr-1.5 text-xs font-normal text-[#11291E]/50">₹199</s>
                  ₹99
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openPayment("ebook");
                }}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#E8C57B]/70 bg-[#D99B26] px-3 py-2.5 text-center text-xs font-extrabold text-[#0D2B1D] shadow-sm transition-all hover:bg-[#D99B26] sm:text-[13px]"
              >
                <span>
                  {t(
                    text(
                      "संपूर्ण 50 धडे वाचा (₹99)",
                      "पूरे 50 अध्याय पढ़ें (₹99)",
                      "Read All 50 Chapters (₹99)",
                    ),
                  )}
                </span>
                <ArrowRight className="size-3.5 shrink-0" />
              </button>
            </div>
          </div>

          {/* Leaf 3: Key Guides Page -> Back of Leaf 3 */}
          <div
            style={{
              zIndex: leafZIndex(3),
              transform: leafTransform(3),
              transitionDuration: "680ms",
            }}
            onClick={() => {
              if (page === 3) handleManualStep(4);
              else if (page === 4) handleManualStep(3);
            }}
            className={`ebook-3d-leaf left-0 w-full cursor-pointer sm:left-1/2 sm:w-1/2 ${
              !leafVisible(3) ? "opacity-0" : ""
            } ${3 < page ? "ebook-3d-leaf-flipped" : ""} ${
              page === 3 || page === 4 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Front of Leaf 3 (Page 3) */}
            <div className="ebook-3d-face ebook-3d-paper flex flex-col justify-between rounded-r-xl border border-[#D99B26]/65 p-4 shadow-md sm:p-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                  <span>
                    {t(text("धडा 5 ते 8 · झलक", "अध्याय 5 से 8 · झलक", "Chapters 5–8 · Preview"))}
                  </span>
                  <span className="tabular-nums">24</span>
                </div>
                <h4 className="mt-3 text-base font-bold leading-snug text-[#0D2B1D]">
                  {t(
                    text(
                      "पिल्लांची काळजी, खाद्य व लसीकरण",
                      "चूज़ों की देखभाल, फ़ीड व टीकाकरण",
                      "Chick care, feed & vaccination",
                    ),
                  )}
                </h4>
                <div className="mt-3 space-y-2 text-xs leading-relaxed text-[#11291E]/85">
                  <div className="rounded-md border border-[#E6DFD3] bg-[#F3EDE2] p-2.5">
                    <p className="font-bold text-[#0D2B1D]">
                      {t(text("1–30 दिवस ब्रूडिंग:", "1–30 दिन ब्रूडिंग:", "1–30 Day Brooding:"))}
                    </p>
                    <p className="mt-0.5">
                      {t(
                        text(
                          "योग्य तापमान, स्वच्छ पाणी आणि पहिल्या 7 दिवसांचा आहार.",
                          "सही तापमान, साफ़ पानी और पहले 7 दिनों का आहार।",
                          "Right warmth, clean water and first 7-day nutrition.",
                        ),
                      )}
                    </p>
                  </div>
                  <div className="rounded-md border border-[#E6DFD3] bg-[#F3EDE2] p-2.5">
                    <p className="font-bold text-[#0D2B1D]">
                      {t(text("खाद्य बचत सूत्र:", "फ़ीड बचत सूत्र:", "Feed Cost Control:"))}
                    </p>
                    <p className="mt-0.5">
                      {t(
                        text(
                          "अझोला, हिरवा चारा आणि घरगुती धान्याचा संतुलित वापर.",
                          "अज़ोला, हरा चारा और घरेलू अनाज का संतुलित उपयोग।",
                          "Balanced greens, azolla and natural feed mixes.",
                        ),
                      )}
                    </p>
                  </div>
                </div>
              </div>
              <p className="border-t border-[#D99B26]/25 pt-2 text-[11px] font-medium text-[#0D2B1D]/70">
                {t(
                  text(
                    "पुढील पान पाहण्यासाठी क्लिक करा →",
                    "अगला पेज देखने के लिए क्लिक करें →",
                    "Tap to flip to final page →",
                  ),
                )}
              </p>
            </div>
            {/* Back of Leaf 3 (Visible on left when Page 4 is open) */}
            <div className="ebook-3d-face ebook-3d-face-back ebook-3d-paper-left hidden flex-col justify-between rounded-l-xl border border-[#D99B26]/55 p-5 sm:flex">
              <div className="border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                {t(text("गावरान फार्म नोट", "फार्म नोट", "Farm Note"))}
              </div>
              <div className="my-auto rounded-xl border border-[#D99B26]/40 bg-[#0D2B1D] p-4 text-[#FAF7F0]">
                <p className="text-xs font-bold text-[#E8C57B]">
                  {t(text("शेतकऱ्यांचा अनुभव", "किसानों का अनुभव", "Practical Field Guide"))}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E8E4D9]">
                  {t(
                    text(
                      "“नियमित नोंदी आणि योग्य लसीकरण वेळापत्रक पाळल्यास मरतुकीचे प्रमाण लक्षणीयरीत्या कमी होते.”",
                      "“नियमित रिकॉर्ड और सही टीकाकरण से नुकसान काफी कम होता है।”",
                      "“Daily tracking and timely vaccination keep flock health steady and predictable.”",
                    ),
                  )}
                </p>
              </div>
              <p className="text-[11px] text-[#0D2B1D]/65">
                ← {t(text("मागील पानावर जा", "पिछले पेज पर जाएं", "Tap to go back"))}
              </p>
            </div>
          </div>

          {/* Leaf 2: Chapter 1 Page -> Back of Leaf 2 */}
          <div
            style={{
              zIndex: leafZIndex(2),
              transform: leafTransform(2),
              transitionDuration: "680ms",
            }}
            onClick={() => {
              if (page === 2) handleManualStep(3);
              else if (page === 3) handleManualStep(2);
            }}
            className={`ebook-3d-leaf left-0 w-full cursor-pointer sm:left-1/2 sm:w-1/2 ${
              !leafVisible(2) ? "opacity-0" : ""
            } ${2 < page ? "ebook-3d-leaf-flipped" : ""} ${
              page === 2 || page === 3 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Front of Leaf 2 (Page 2: Chapter 1) */}
            <div className="ebook-3d-face ebook-3d-paper flex flex-col justify-between rounded-r-xl border border-[#D99B26]/65 p-4 shadow-md sm:p-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                  <span>
                    {t(text("धडा 1 · मोफत वाचन", "अध्याय 1 · मुफ़्त पढ़ें", "Chapter 1 · Free Read"))}
                  </span>
                  <span className="tabular-nums">04</span>
                </div>
                <h4 className="mt-3 text-base font-bold leading-snug text-[#0D2B1D]">
                  {t(
                    text(
                      "धडा 1: व्यवसाय परिचय",
                      "अध्याय 1: व्यवसाय परिचय",
                      "Chapter 1: Business Introduction",
                    ),
                  )}
                </h4>
                <p className="mt-2.5 text-xs leading-relaxed text-[#11291E]/85">
                  {t(
                    text(
                      "गावरान कुक्कुटपालनाची सुरुवात करताना आपले उद्दिष्ट, उपलब्ध जागा, पिल्लांचा विश्वसनीय स्रोत आणि स्थानिक बाजारपेठेची मागणी आधी समजून घ्या.",
                      "देशी पोल्ट्री शुरू करने से पहले अपना लक्ष्य, उपलब्ध जगह, विश्वसनीय चूज़ों का स्रोत और स्थानीय बाज़ार की मांग समझें।",
                      "Before starting desi poultry, define your scale, available space, trusted chick source and local demand.",
                    ),
                  )}
                </p>
                <div className="mt-2.5 rounded-md border-l-2 border-[#D99B26] bg-[#F3EDE2] px-2.5 py-2 text-[11px] leading-relaxed text-[#0D2B1D]">
                  {t(
                    text(
                      "• 50 ते 100 पक्ष्यांपासून सुरक्षित सुरुवात करा आणि रोजच्या नोंदी ठेवा.",
                      "• 50 से 100 पक्षियों से सुरक्षित शुरुआत करें और दैनिक रिकॉर्ड रखें।",
                      "• Start safely with 50–100 birds and log daily feed & eggs.",
                    ),
                  )}
                </div>
              </div>
              <p className="border-t border-[#D99B26]/25 pt-2 text-[11px] font-medium text-[#0D2B1D]/70">
                {t(
                  text(
                    "पुढील पान उलटण्यासाठी क्लिक करा →",
                    "अगला पेज पलटने के लिए क्लिक करें →",
                    "Tap to turn page →",
                  ),
                )}
              </p>
            </div>
            {/* Back of Leaf 2 */}
            <div className="ebook-3d-face ebook-3d-face-back ebook-3d-paper-left hidden flex-col justify-between rounded-l-xl border border-[#D99B26]/55 p-5 sm:flex">
              <div className="border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                {t(text("धडा 1 सारांश", "अध्याय 1 सारांश", "Chapter 1 Summary"))}
              </div>
              <div className="space-y-2 text-xs text-[#11291E]/85">
                <p className="font-bold text-[#0D2B1D]">
                  {t(text("सुरुवातीचे 4 सुवर्ण नियम:", "शुरुआत के 4 नियम:", "4 Starting Essentials:"))}
                </p>
                <p>
                  1. {t(text("हवेशीर व कोरडा शेड", "हवादार व सूखा शेड", "Dry & ventilated shelter"))}
                </p>
                <p>2. {t(text("शुद्ध अस्सल गावरान जात", "असली देशी नस्ल", "Authentic desi breed"))}</p>
                <p>
                  3.{" "}
                  {t(
                    text(
                      "वेळेवर लसीकरण व स्वच्छ पाणी",
                      "समय पर टीका व साफ़ पानी",
                      "Timely vaccines & clean water",
                    ),
                  )}
                </p>
                <p>
                  4.{" "}
                  {t(text("अचूक खर्च-नफा नोंद", "सटीक खर्च-लाभ हिसाब", "Daily cost & income ledger"))}
                </p>
              </div>
              <p className="text-[11px] text-[#0D2B1D]/65">
                ← {t(text("मागील पानावर जा", "पिछले पेज पर जाएं", "Tap to go back"))}
              </p>
            </div>
          </div>

          {/* Leaf 1: Index (अनुक्रमणिका) -> Back of Leaf 1 */}
          <div
            style={{
              zIndex: leafZIndex(1),
              transform: leafTransform(1),
              transitionDuration: "680ms",
            }}
            onClick={() => {
              if (page === 1) handleManualStep(2);
              else if (page === 2) handleManualStep(1);
            }}
            className={`ebook-3d-leaf left-0 w-full cursor-pointer sm:left-1/2 sm:w-1/2 ${
              !leafVisible(1) ? "opacity-0" : ""
            } ${1 < page ? "ebook-3d-leaf-flipped" : ""} ${
              page === 1 || page === 2 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Front of Leaf 1 (Page 1: अनुक्रमणिका) */}
            <div className="ebook-3d-face ebook-3d-paper flex flex-col justify-between rounded-r-xl border border-[#D99B26]/65 p-4 shadow-md sm:p-5">
              <div>
                <div className="flex items-center justify-between border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                  <span>
                    {t(text("अनुक्रमणिका · 50 धडे", "अनुक्रमणिका · 50 अध्याय", "Index · 50 Chapters"))}
                  </span>
                  <span className="tabular-nums">02</span>
                </div>
                <h4 className="mt-2.5 text-base font-bold text-[#0D2B1D]">
                  {t(text("ई-बुकमधील प्रमुख प्रकरणे", "ई-बुक के मुख्य अध्याय", "Inside the E-book"))}
                </h4>
                <ol className="mt-2 space-y-1.5 text-[11px] leading-snug text-[#11291E]/85">
                  <li className="rounded bg-[#0D2B1D]/10 px-2 py-1 font-bold text-[#0D2B1D]">
                    1. {t(text("व्यवसाय परिचय", "व्यवसाय परिचय", "Business Introduction"))}
                  </li>
                  <li className="px-2">
                    2.{" "}
                    {t(
                      text(
                        "अस्सल गावरान जातींची निवड",
                        "असली देशी नस्लों का चयन",
                        "Selecting Desi Breeds",
                      ),
                    )}
                  </li>
                  <li className="px-2">
                    3.{" "}
                    {t(
                      text(
                        "कमी खर्चात शेड बांधणी",
                        "कम खर्च में शेड निर्माण",
                        "Low-cost Shed Construction",
                      ),
                    )}
                  </li>
                  <li className="px-2">
                    4. {t(text("ब्रूडिंग व्यवस्थापन", "ब्रूडिंग प्रबंधन", "Brooding Management"))}
                  </li>
                  <li className="px-2">5. {t(text("संतुलित खाद्य", "संतुलित फ़ीड", "Balanced Feed"))}</li>
                  <li className="px-2">
                    7.{" "}
                    {t(
                      text(
                        "संपूर्ण लसीकरण वेळापत्रक",
                        "संपूर्ण टीकाकरण समय-सारणी",
                        "Full Vaccination Schedule",
                      ),
                    )}
                  </li>
                  <li className="px-2 font-semibold text-[#D99B26]">
                    +{" "}
                    {t(
                      text(
                        "धडा 8 ते 50 (मार्केटिंग व नफा)",
                        "अध्याय 8 से 50 (बिक्री व लाभ)",
                        "Chapters 8–50 (Sales & Profit)",
                      ),
                    )}
                  </li>
                </ol>
              </div>
              <p className="border-t border-[#D99B26]/25 pt-2 text-[11px] font-medium text-[#0D2B1D]/70">
                {t(
                  text(
                    "धडा 1 वाचण्यासाठी क्लिक करा →",
                    "अध्याय 1 पढ़ने के लिए क्लिक करें →",
                    "Tap for Chapter 1 →",
                  ),
                )}
              </p>
            </div>
            {/* Back of Leaf 1 */}
            <div className="ebook-3d-face ebook-3d-face-back ebook-3d-paper-left hidden flex-col justify-between rounded-l-xl border border-[#D99B26]/55 p-5 sm:flex">
              <div className="border-b border-[#D99B26]/30 pb-2 text-[11px] font-bold text-[#D99B26]">
                GavRan Farm · {t(text("अभ्यासिका", "पुस्तिका", "Handbook"))}
              </div>
              <div className="my-auto text-center">
                <img
                  src="/gavranfarm-logo.jpg"
                  alt="GavRan Farm"
                  width="64"
                  height="64"
                  className="mx-auto size-16 rounded-full border-2 border-[#D99B26] shadow-sm"
                />
                <p className="mt-3 text-sm font-bold text-[#0D2B1D]">
                  {t(text("गावरान कुक्कुटपालन", "देशी पोल्ट्री", "Desi Poultry"))}
                </p>
                <p className="mt-1 text-xs text-[#11291E]/75">
                  {t(
                    text(
                      "50 धडे · 150+ पाने · व्यावहारिक मराठी मार्गदर्शन",
                      "50 अध्याय · 150+ पेज · व्यावहारिक मार्गदर्शन",
                      "50 chapters · 150+ pages · field guide",
                    ),
                  )}
                </p>
              </div>
              <p className="text-[11px] text-[#0D2B1D]/65">
                ← {t(text("अनुक्रमणिकेकडे जा", "अनुक्रमणिका पर जाएं", "Back to Index"))}
              </p>
            </div>
          </div>

          {/* Leaf 0: Front Hardcover -> Inside Front Cover */}
          <div
            style={{
              zIndex: leafZIndex(0),
              transform: leafTransform(0),
              transitionDuration: "680ms",
            }}
            onClick={() => {
              if (page === 0) handleManualStep(1);
              else if (page === 1) handleManualStep(0);
            }}
            className={`ebook-3d-leaf left-0 w-full cursor-pointer sm:left-1/2 sm:w-1/2 ${
              !leafVisible(0) ? "opacity-0" : ""
            } ${0 < page ? "ebook-3d-leaf-flipped" : ""} ${
              page === 0 || page === 1 ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            {/* Front Cover Face (Leaf 0 Front) */}
            <div className="ebook-3d-face flex flex-col justify-between rounded-r-xl rounded-l-[4px] border border-[#D99B26]/70 bg-[#16382B] shadow-[0_24px_48px_-14px_rgba(10,28,20,0.65)] [transform:translateZ(0.5px)]">
              <img
                src="/assets/aistudio/ebook-cover.webp"
                alt={t(
                  text(
                    "गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत ई-बुक मुखपृष्ठ",
                    "देशी पोल्ट्री: शुरुआत से बिक्री तक ई-बुक कवर",
                    "Desi poultry e-book cover",
                  ),
                )}
                className="h-full w-full scale-[1.24] object-cover object-[54%_50%]"
                loading="eager"
              />
              {/* Subtle Spine Ridge & Gold Foil Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-black/45 via-white/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0B2017]/95 via-[#0B2017]/70 to-transparent px-3.5 py-2.5"
              >
                <span className="text-[11px] font-bold text-[#E8C57B]">
                  {t(text("50 धडे · 150+ पाने", "50 अध्याय · 150+ पेज", "50 Chapters · 150+ Pages"))}
                </span>
                <span className="flex items-center gap-1 rounded-full border border-[#D99B26]/60 bg-[#0D2B1D]/90 px-2 py-0.5 text-[10px] font-bold text-[#FAF7F0]">
                  <BookOpen className="size-3 text-[#D99B26]" />
                  {t(text("उघडा", "खोलें", "Open"))}
                </span>
              </div>
            </div>

            {/* Inside Front Cover (Leaf 0 Back, visible on left when Index opens) */}
            <div className="ebook-3d-face ebook-3d-face-back hidden flex-col justify-between rounded-l-xl border border-[#D99B26]/60 bg-[#16382B] p-5 text-[#FAF7F0] shadow-inner sm:flex">
              <div className="border-b border-[#D99B26]/35 pb-2">
                <p className="text-[10px] font-bold tracking-widest text-[#E8C57B]">
                  GAVRAN FARM · SATARA
                </p>
              </div>
              <div className="my-auto space-y-2 text-center">
                <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full border border-[#D99B26]/60 bg-[#0D2B1D] text-[#D99B26]">
                  <BookOpen className="size-5" />
                </span>
                <h4 className="text-sm font-bold leading-snug text-white">
                  {t(
                    text(
                      "गावरान कुक्कुटपालन:\nशून्यापासून विक्रीपर्यंत",
                      "देशी पोल्ट्री:\nशुरुआत से बिक्री तक",
                      "Desi Poultry:\nFrom Zero to Sales",
                    ),
                  )}
                </h4>
                <p className="text-[11px] leading-relaxed text-[#E8E4D9]/85">
                  {t(
                    text(
                      "शेतकऱ्यांसाठी सोपी, विज्ञानाधारित आणि व्यावहारिक मार्गदर्शिका.",
                      "किसानों के लिए सरल, वैज्ञानिक और व्यावहारिक गाइड।",
                      "Simple, practical poultry management handbook.",
                    ),
                  )}
                </p>
              </div>
              <p className="text-center text-[10px] text-[#E8C57B]/85">
                ←{" "}
                {t(
                  text(
                    "कव्हर बंद करण्यासाठी क्लिक करा",
                    "कवर बंद करने के लिए क्लिक करें",
                    "Tap to close cover",
                  ),
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Manual Controls (< > Arrows + Page Dots + Auto-Play Toggle) */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => handleManualStep(page > 0 ? page - 1 : TOTAL_STATES - 1)}
          aria-label={t(text("मागील पान", "पिछला पेज", "Previous page"))}
          className="flex size-9 items-center justify-center rounded-full border border-[#D99B26]/70 bg-[#F3EDE2] text-[#0D2B1D] shadow-xs transition-colors hover:bg-[#0D2B1D] hover:text-[#FAF7F0]"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex items-center gap-1.5 rounded-full border border-[#E6DFD3] bg-[#F3EDE2] px-3 py-1.5">
          {stepLabels.map((label, idx) => (
            <button
              key={label.en}
              type="button"
              onClick={() => handleManualStep(idx)}
              aria-label={t(label)}
              aria-current={page === idx ? "page" : undefined}
              className={`h-2 rounded-full transition-all ${
                page === idx ? "w-5 bg-[#0D2B1D]" : "w-2 bg-[#D99B26]/45 hover:bg-[#D99B26]"
              }`}
            />
          ))}
          <span className="ml-1.5 text-[11px] font-bold text-[#0D2B1D] whitespace-nowrap">
            {t(stepLabels[page] ?? text("मुखपृष्ठ", "मुखपृष्ठ", "Cover"))}
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleManualStep(page < TOTAL_STATES - 1 ? page + 1 : 0)}
          aria-label={t(text("पुढील पान", "अगला पेज", "Next page"))}
          className="flex size-9 items-center justify-center rounded-full border border-[#D99B26]/70 bg-[#F3EDE2] text-[#0D2B1D] shadow-xs transition-colors hover:bg-[#0D2B1D] hover:text-[#FAF7F0]"
        >
          <ChevronRight className="size-4" />
        </button>

        <button
          type="button"
          onClick={() => setManualPaused((prev) => !prev)}
          aria-label={t(
            isAutoActive
              ? text("ऑटो-फ्लिप थांबवा", "ऑटो-फ्लिप रोकें", "Pause auto-flip")
              : text("ऑटो-फ्लिप सुरू करा", "ऑटो-फ्लिप शुरू करें", "Resume auto-flip"),
          )}
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#D99B26]/55 bg-[#0D2B1D] px-3 text-[11px] font-semibold text-[#FAF7F0] transition-colors hover:bg-[#0D2B1D]"
        >
          {manualPaused ? (
            <Play className="size-3 text-[#E8C57B]" />
          ) : (
            <Pause className="size-3 text-[#E8C57B]" />
          )}
          <span>
            {t(
              manualPaused ? text("ऑटो सुरू", "ऑटो शुरू", "Auto") : text("ऑटो चालू", "ऑटो चालू", "Auto"),
            )}
          </span>
        </button>
      </div>
    </div>
  );
}
