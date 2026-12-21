import { useState } from "react";
import { Calculator, Info, RotateCcw } from "lucide-react";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { Button } from "@/components/ui/button";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";

const DEFAULTS = {
  chicks: 100,
  chickPrice: 35,
  feedAndCarePerBird: 210,
  survivalRate: 92,
  avgSellingPrice: 380,
};

function formatInr(amount: number) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function ProfitCalculator() {
  const t = useT();
  const [chicks, setChicks] = useState(DEFAULTS.chicks);
  const [chickPrice, setChickPrice] = useState(DEFAULTS.chickPrice);
  const [feedAndCare, setFeedAndCare] = useState(DEFAULTS.feedAndCarePerBird);
  const [survivalRate, setSurvivalRate] = useState(DEFAULTS.survivalRate);
  const [sellingPrice, setSellingPrice] = useState(DEFAULTS.avgSellingPrice);

  const survivingBirds = Math.max(0, Math.round((chicks * survivalRate) / 100));
  const totalChickCost = chicks * chickPrice;
  const totalCareCost = chicks * feedAndCare;
  const totalCost = totalChickCost + totalCareCost;
  const estimatedRevenue = survivingBirds * sellingPrice;
  const estimatedProfit = estimatedRevenue - totalCost;
  const profitPerBird = survivingBirds > 0 ? estimatedProfit / survivingBirds : 0;

  const reset = () => {
    setChicks(DEFAULTS.chicks);
    setChickPrice(DEFAULTS.chickPrice);
    setFeedAndCare(DEFAULTS.feedAndCarePerBird);
    setSurvivalRate(DEFAULTS.survivalRate);
    setSellingPrice(DEFAULTS.avgSellingPrice);
  };

  return (
    <section
      id="profit-calculator"
      className="scroll-mt-20 border-t border-[#E6DFD3] bg-[#FAF7F0] py-14 md:py-20"
    >
      <RevealOnScroll className="agri-wrap max-w-5xl">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#8C6112] uppercase">
              <Calculator className="size-4" />
              {t(
                text(
                  "नियोजन साधन · नमुना गणित",
                  "नियोजन टूल · नमूना गणना",
                  "Planning Tool · Sample Math",
                ),
              )}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0D2B1D] sm:text-3xl [text-wrap:balance]">
              {t(
                text(
                  "पिल्लांचा खर्च व नफा अंदाज कॅल्क्युलेटर",
                  "चूज़ों का खर्च व लाभ अनुमान कैलकुलेटर",
                  "Desi Poultry Cost & Profit Estimator",
                ),
              )}
            </h2>
            <p className="mt-1.5 text-sm text-[#11291E]/75 sm:text-base">
              {t(
                text(
                  "पक्षी संख्या, खाद्य खर्च व बाजारभाव बदलून तुमच्या बॅचचा अंदाजे हिशोब लगेच पहा.",
                  "पक्षी संख्या, फ़ीड खर्च और बाज़ार भाव बदलकर अपने बैच का अनुमानित हिसाब तुरंत देखें।",
                  "Adjust bird count, feed cost and selling price to estimate a sample batch.",
                ),
              )}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={reset}
            className="shrink-0 gap-1.5 border-[#D99B26]/60 bg-white text-[#0D2B1D] hover:bg-[#F3EDE2]"
          >
            <RotateCcw className="size-3.5" />
            {t(text("100 पिल्लांचे नमुना गणित", "100 चूज़ों का नमूना", "Reset to 100 chicks"))}
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-5 rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-soft sm:p-7">
            <SliderField
              id="calc-chicks"
              label={t(text("एकूण पिल्ले संख्या", "कुल चूज़ों की संख्या", "Total Chicks"))}
              valueDisplay={`${chicks}`}
              min={25}
              max={1000}
              step={25}
              value={chicks}
              onChange={setChicks}
            />
            <SliderField
              id="calc-chick-price"
              label={t(
                text("प्रति पिल्लू खरेदी दर (₹)", "प्रति चूज़ा खरीद दर (₹)", "Price per Chick (₹)"),
              )}
              valueDisplay={`₹${chickPrice}`}
              min={15}
              max={120}
              step={5}
              value={chickPrice}
              onChange={setChickPrice}
            />
            <SliderField
              id="calc-feed"
              label={t(
                text(
                  "खाद्य, लस व इतर खर्च / पक्षी (₹)",
                  "फ़ीड, टीका व अन्य खर्च / पक्षी (₹)",
                  "Feed, Vaccine & Care / Bird (₹)",
                ),
              )}
              valueDisplay={`₹${feedAndCare}`}
              min={80}
              max={450}
              step={10}
              value={feedAndCare}
              onChange={setFeedAndCare}
            />
            <SliderField
              id="calc-survival"
              label={t(
                text(
                  "अंदाजे जिवंत राहण्याचे प्रमाण (%)",
                  "अनुमानित जीवित दर (%)",
                  "Estimated Survival Rate (%)",
                ),
              )}
              valueDisplay={`${survivalRate}%`}
              min={70}
              max={98}
              step={1}
              value={survivalRate}
              onChange={setSurvivalRate}
            />
            <SliderField
              id="calc-selling"
              label={t(
                text(
                  "अंदाजे विक्री दर / पक्षी (₹)",
                  "अनुमानित बिक्री दर / पक्षी (₹)",
                  "Estimated Selling Price / Bird (₹)",
                ),
              )}
              valueDisplay={`₹${sellingPrice}`}
              min={180}
              max={750}
              step={10}
              value={sellingPrice}
              onChange={setSellingPrice}
            />
          </div>

          <div className="flex flex-col justify-between gap-5 rounded-3xl border border-[#F4C95D]/45 bg-[#0D2B1D] p-6 text-[#FAF7F0] shadow-lift sm:p-7">
            <div className="space-y-4">
              <div className="border-b border-[#FAF7F0]/15 pb-4">
                <p className="text-xs font-semibold tracking-wider text-[#F4C95D] uppercase">
                  {t(text("अंदाजे निव्वळ शिल्लक", "अनुमानित शुद्ध लाभ", "Estimated Net Margin"))}
                </p>
                <p
                  className={`mt-1 text-3xl font-extrabold tabular-nums sm:text-4xl ${
                    estimatedProfit >= 0 ? "text-[#F4C95D]" : "text-rose-300"
                  }`}
                >
                  {formatInr(estimatedProfit)}
                </p>
                <p className="mt-1 text-xs text-[#FAF7F0]/80 tabular-nums">
                  {t(
                    text(
                      `अंदाजे ${survivingBirds} तयार पक्षी · प्रति पक्षी ${formatInr(profitPerBird)}`,
                      `लगभग ${survivingBirds} तैयार पक्षी · प्रति पक्षी ${formatInr(profitPerBird)}`,
                      `Approx. ${survivingBirds} ready birds · ${formatInr(profitPerBird)} / bird`,
                    ),
                  )}
                </p>
              </div>

              <div className="space-y-2.5 text-sm">
                <SummaryRow
                  label={t(text("पिल्लांचा खर्च", "चूज़ों की लागत", "Chick cost"))}
                  value={formatInr(totalChickCost)}
                />
                <SummaryRow
                  label={t(text("खाद्य व संगोपन खर्च", "फ़ीड व देखभाल खर्च", "Feed & care cost"))}
                  value={formatInr(totalCareCost)}
                />
                <SummaryRow
                  label={t(text("एकूण अंदाजे खर्च", "कुल अनुमानित खर्च", "Total estimated cost"))}
                  value={formatInr(totalCost)}
                  strong
                />
                <SummaryRow
                  label={t(text("एकूण अंदाजे विक्री", "कुल अनुमानित बिक्री", "Estimated gross sales"))}
                  value={formatInr(estimatedRevenue)}
                  strong
                  accent
                />
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-2xl border border-[#F4C95D]/35 bg-[#16422D] p-3.5 text-xs leading-relaxed text-[#FAF7F0]/90">
              <Info className="mt-0.5 size-4 shrink-0 text-[#F4C95D]" />
              <p>
                {t(
                  text(
                    "टीप: हे फक्त नियोजनासाठी अंदाजे नमुना गणित आहे. प्रत्यक्ष खर्च, मृत्युदर आणि बाजारभावानुसार परिणाम बदलतात — नफ्याची हमी दिली जात नाही.",
                    "नोट: यह केवल योजना बनाने के लिए अनुमानित गणना है। वास्तविक खर्च, मृत्यु दर और बाज़ार भाव के अनुसार परिणाम बदलते हैं — लाभ की गारंटी नहीं है।",
                    "Note: This is an illustrative planning estimate only. Actual costs, mortality and market prices vary — profit is not guaranteed.",
                  ),
                )}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}

function SliderField({
  id,
  label,
  valueDisplay,
  min,
  max,
  step,
  value,
  onChange,
}: {
  id: string;
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (next: number) => void;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-[#11291E]">
          {label}
        </label>
        <span className="rounded-md bg-[#FAF7F0] px-2.5 py-0.5 text-sm font-bold text-[#0D2B1D] tabular-nums ring-1 ring-[#E6DFD3]">
          {valueDisplay}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#E6DFD3] accent-[#D99B26]"
      />
    </div>
  );
}

function SummaryRow({
  label,
  value,
  strong = false,
  accent = false,
}: {
  label: string;
  value: string;
  strong?: boolean;
  accent?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-3 ${
        strong ? "border-t border-[#FAF7F0]/15 pt-2.5 font-bold" : "text-[#FAF7F0]/85"
      }`}
    >
      <span>{label}</span>
      <span className={`tabular-nums ${accent ? "text-[#F4C95D]" : "text-[#FAF7F0]"}`}>
        {value}
      </span>
    </div>
  );
}
