import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  ShieldCheck,
  User,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import sonaliImg from "@/assets/images/upcoming_chicks_15day_1796891790322.webp";
import kaveriImg from "@/assets/product-chicks-15day.jpg";
import pureGavranImg from "@/assets/product-chicks-1month.jpg";
import { RevealOnScroll } from "@/components/site/RevealOnScroll";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import {
  IncubatorOrderDialog,
  THERMOCOL_INCUBATOR_MODELS,
  type IncubatorModelId,
} from "@/components/agri/IncubatorOrderDialog";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { text } from "@/lib/agri-content";
import { useT } from "@/lib/i18n";
import {
  WHATSAPP_DISPLAY,
  chicksPreBookingMessage,
  isValidIndianMobile,
  normalizeIndianMobile,
  whatsappLink,
  type ChickPreBookingPayload,
} from "@/lib/site";

export type ChickBreedId = "sonali" | "kaveri" | "pure_gavran";
type ChickAgeId = "1_day" | "15_days" | "1_month";

export type ChickBreed = {
  id: ChickBreedId;
  image: string;
  imageAlt: string;
  title: ReturnType<typeof text>;
  selectLabel: string;
  description: ReturnType<typeof text>;
  availability: ReturnType<typeof text>;
  tag: ReturnType<typeof text>;
};

const MIN_CHICKS_ORDER = 50;
const QUANTITY_PRESETS = [50, 100, 200, 500] as const;

const CHICK_AGES: readonly { id: ChickAgeId; label: string }[] = [
  { id: "1_day", label: "१ दिवसाची (Day-Old)" },
  { id: "15_days", label: "१५ दिवसांची (लसीकरण झालेली)" },
  { id: "1_month", label: "१ महिन्याची (मोठी पिल्ले)" },
] as const;

export const AVAILABILITY_TEXT = text(
  "उपलब्ध वय: १ दिवसाची | १५ दिवसांची | १ महिन्याची • किमान ५० पिल्ले",
  "उपलब्ध आयु: १ दिन | १५ दिन | १ महीना • न्यूनतम ५० चूज़े",
  "Available ages: 1 day | 15 days | 1 month • Min. 50 chicks",
);

export const CHICK_BREEDS: readonly ChickBreed[] = [
  {
    id: "sonali",
    image: sonaliImg,
    imageAlt: "सोनाली पिल्ले — GavRan Farm",
    title: text("सोनाली पिल्ले (Sonali Chicks)", "सोनाली चूज़े (Sonali Chicks)", "Sonali Chicks"),
    selectLabel: "सोनाली पिल्ले (Sonali Chicks)",
    description: text(
      "अंडी व मांस दोन्हीसाठी उत्तम, कमी खाद्यात चांगली वाढ.",
      "अंडे और मांस दोनों के लिए उत्तम, कम चारे में अच्छी वृद्धि।",
      "Ideal for both eggs and meat, with strong growth on lower feed intake.",
    ),
    availability: AVAILABILITY_TEXT,
    tag: text("अंडी व मांस", "अंडे व मांस", "Dual purpose"),
  },
  {
    id: "kaveri",
    image: kaveriImg,
    imageAlt: "कावेरी पिल्ले — GavRan Farm",
    title: text("कावेरी पिल्ले (Kaveri Chicks)", "कावेरी चूज़े (Kaveri Chicks)", "Kaveri Chicks"),
    selectLabel: "कावेरी पिल्ले (Kaveri Chicks)",
    description: text(
      "जलद वजन वाढ आणि उच्च रोगप्रतिकारक शक्ती.",
      "तेज़ वज़न वृद्धि और उच्च रोग प्रतिरोधक क्षमता।",
      "Fast weight gain paired with strong natural disease resistance.",
    ),
    availability: AVAILABILITY_TEXT,
    tag: text("जलद वाढ", "तेज़ वृद्धि", "Fast growth"),
  },
  {
    id: "pure_gavran",
    image: pureGavranImg,
    imageAlt: "प्युअर गावरान पिल्ले — GavRan Farm",
    title: text(
      "प्युअर गावरान पिल्ले (Pure Gavran Chicks)",
      "प्योर गावरान चूज़े (Pure Gavran Chicks)",
      "Pure Gavran Chicks",
    ),
    selectLabel: "प्युअर गावरान पिल्ले (Pure Gavran Chicks)",
    description: text(
      "अस्सल गावरान चव व बाजारात सर्वाधिक मागणी.",
      "असली देशी स्वाद और बाज़ार में सबसे ज़्यादा मांग।",
      "Authentic desi taste and the highest demand across local markets.",
    ),
    availability: AVAILABILITY_TEXT,
    tag: text("सर्वाधिक मागणी", "सर्वाधिक मांग", "High demand"),
  },
] as const;

type FormErrors = {
  fullName?: string;
  mobile?: string;
  quantity?: string;
  location?: string;
};

export function ChickPreBookingDialog({
  open,
  onOpenChange,
  initialBreed,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialBreed: ChickBreedId;
}) {
  const [selectedBreed, setSelectedBreed] = useState<ChickBreedId>(initialBreed);
  const [selectedAge, setSelectedAge] = useState<ChickAgeId>("1_day");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [quantityInput, setQuantityInput] = useState("");
  const [location, setLocation] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<ChickPreBookingPayload | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedBreed(initialBreed);
      setErrors({});
      setSubmitted(null);
    }
  }, [open, initialBreed]);

  const resetForAnother = () => {
    setSubmitted(null);
    setErrors({});
  };

  const cleanMobile = normalizeIndianMobile(mobile);
  const mobileValid = isValidIndianMobile(cleanMobile);
  const parsedQty = Number.parseInt(quantityInput, 10);
  const activeBreedMeta = CHICK_BREEDS.find((b) => b.id === selectedBreed) ?? CHICK_BREEDS[0]!;
  const activeAgeMeta = CHICK_AGES.find((a) => a.id === selectedAge) ?? CHICK_AGES[0]!;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "कृपया तुमचे पूर्ण नाव लिहा.";
    }
    if (!mobileValid) {
      nextErrors.mobile = "कृपया योग्य 10-अंकी मोबाईल नंबर टाका.";
    }
    if (!Number.isFinite(parsedQty) || parsedQty < MIN_CHICKS_ORDER) {
      nextErrors.quantity = "किमान ५० पिल्लांची ऑर्डर आवश्यक आहे";
    }
    if (location.trim().length < 3) {
      nextErrors.location = "कृपया तुमचे गाव, तालुका आणि जिल्हा लिहा.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted({
      fullName: fullName.trim(),
      mobile: cleanMobile,
      breedLabel: activeBreedMeta.selectLabel,
      ageLabel: activeAgeMeta.label,
      quantity: parsedQty,
      location: location.trim(),
    });
  };

  const submittedWhatsappUrl = submitted
    ? whatsappLink(chicksPreBookingMessage(submitted))
    : whatsappLink();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[90svh] max-w-md overflow-y-auto rounded-3xl border-2 border-[#D99B26]/65 bg-[#FAF7F0] p-0 text-[#0D2B1D] shadow-lift"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-br from-[#0D2B1D] via-[#123926] to-[#16422D] px-6 pt-6 pb-5 text-[#FAF7F0]">
          <DialogHeader className="pr-6 text-left">
            <DialogTitle className="text-xl leading-snug font-extrabold text-[#F4C95D] sm:text-2xl">
              🐣 पिल्ली प्री-बुकिंग फॉर्म
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/85 sm:text-sm">
              खात्रीशीर व लसीकरण केलेली पिल्ली आगाऊ नोंदणी करा. (किमान ५० पिल्ले)
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 py-5 sm:py-6">
          {submitted ? (
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-[#1B8A4B]/35 bg-[#1B8A4B]/10 p-4">
                <CheckCircle2
                  className="mt-0.5 size-6 shrink-0 text-[#1B8A4B]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed font-extrabold text-[#0D2B1D] sm:text-[15px]">
                    तुमची प्री-बुकिंग नोंदणी यशस्वी झाली आहे! आमची टीम लवकरच तुमच्याशी संपर्क साधेल.
                  </p>
                </div>
              </div>

              {/* Summary Details */}
              <dl className="divide-y divide-[#E6DFD3] rounded-2xl border border-[#E6DFD3] bg-white px-4 py-1 text-sm">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">शेतकऱ्याचे नाव</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.fullName}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">मोबाईल नंबर</dt>
                  <dd className="font-bold text-[#0D2B1D] tabular-nums">+91 {submitted.mobile}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">पिल्लांची जात</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.breedLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">पिल्लांचे वय</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.ageLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">पिल्लांची संख्या</dt>
                  <dd className="font-bold text-[#145C36] tabular-nums">
                    {submitted.quantity} पिल्ले
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2.5">
                  <dt className="shrink-0 text-[#465B50]">गाव / तालुका / जिल्हा</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.location}</dd>
                </div>
              </dl>

              {/* Direct WhatsApp CTA */}
              <a
                href={submittedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1B8A4B] px-5 text-sm font-extrabold text-white shadow-soft transition-colors hover:bg-[#15733D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D2B1D] focus-visible:ring-offset-2 sm:text-[15px]"
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                <span>WhatsApp वर माहिती पाठवा ({WHATSAPP_DISPLAY})</span>
              </a>

              <div className="flex items-center justify-between gap-3 pt-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="cursor-pointer text-[#8C6112] underline underline-offset-4 hover:text-[#0D2B1D]"
                >
                  माहिती बदला / पुन्हा नोंदणी
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="cursor-pointer text-[#465B50] underline underline-offset-4 hover:text-[#0D2B1D]"
                >
                  बंद करा
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Full Name */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="prebook-full-name"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <User className="size-4 text-[#145C36]" aria-hidden="true" />
                  शेतकऱ्याचे पूर्ण नाव <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="prebook-full-name"
                  type="text"
                  autoComplete="name"
                  placeholder="तुमचे पूर्ण नाव लिहा"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: "" }));
                  }}
                  className="h-11 rounded-xl border-[#D8CEBC] bg-white text-[15px] text-[#0D2B1D] placeholder:text-sm placeholder:text-[#465B50]/70 focus-visible:border-[#0D2B1D] focus-visible:ring-[#D99B26]/40"
                />
                {errors.fullName && (
                  <p className="text-xs font-semibold text-destructive">{errors.fullName}</p>
                )}
              </div>

              {/* Mobile Number */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="prebook-mobile"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <Phone className="size-4 text-[#145C36]" aria-hidden="true" />
                  10 अंकी मोबाईल नंबर <span className="text-destructive">*</span>
                </Label>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#D8CEBC] bg-white transition-colors focus-within:border-[#0D2B1D] focus-within:ring-2 focus-within:ring-[#D99B26]/35">
                  <span className="border-r border-[#E6DFD3] bg-[#F3EDE2] px-3 py-2.5 text-sm font-bold text-[#0D2B1D] select-none">
                    +91
                  </span>
                  <Input
                    id="prebook-mobile"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={14}
                    placeholder="तुमचा 10 अंकी मोबाईल नंबर टाका"
                    value={cleanMobile}
                    onChange={(e) => {
                      setMobile(normalizeIndianMobile(e.target.value));
                      if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: "" }));
                    }}
                    className="h-11 border-0 bg-transparent px-3 text-base font-bold tracking-wider text-[#0D2B1D] tabular-nums shadow-none placeholder:text-sm placeholder:font-medium placeholder:tracking-normal placeholder:text-[#465B50]/70 focus-visible:ring-0"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 text-xs">
                  {errors.mobile ? (
                    <p className="font-semibold text-destructive">{errors.mobile}</p>
                  ) : mobileValid ? (
                    <p className="inline-flex items-center gap-1 font-semibold text-[#1B8A4B]">
                      <Check className="size-3.5" aria-hidden="true" />
                      योग्य मोबाईल नंबर
                    </p>
                  ) : (
                    <p className="text-[#465B50]">संपर्कासाठी 10 अंकी मोबाईल नंबर</p>
                  )}
                  <span className="shrink-0 font-semibold text-[#465B50] tabular-nums">
                    {cleanMobile.length}/10
                  </span>
                </div>
              </div>

              {/* Breed Selector */}
              <div className="space-y-1.5">
                <Label htmlFor="prebook-breed" className="text-sm font-bold text-[#0D2B1D]">
                  पिल्लांची जात <span className="text-destructive">*</span>
                </Label>
                <select
                  id="prebook-breed"
                  value={selectedBreed}
                  onChange={(e) => setSelectedBreed(e.target.value as ChickBreedId)}
                  className="h-11 w-full cursor-pointer rounded-xl border border-[#D8CEBC] bg-white px-3 text-[15px] font-semibold text-[#0D2B1D] transition-colors focus:border-[#0D2B1D] focus:outline-none focus:ring-2 focus:ring-[#D99B26]/35"
                >
                  {CHICK_BREEDS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.selectLabel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Chick Age Selector */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="prebook-age"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <Calendar className="size-4 text-[#145C36]" aria-hidden="true" />
                  पिल्लांचे वय <span className="text-destructive">*</span>
                </Label>
                <select
                  id="prebook-age"
                  value={selectedAge}
                  onChange={(e) => setSelectedAge(e.target.value as ChickAgeId)}
                  className="h-11 w-full cursor-pointer rounded-xl border border-[#D8CEBC] bg-white px-3 text-[15px] font-semibold text-[#0D2B1D] transition-colors focus:border-[#0D2B1D] focus:outline-none focus:ring-2 focus:ring-[#D99B26]/35"
                >
                  {CHICK_AGES.map((age) => (
                    <option key={age.id} value={age.id}>
                      {age.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="space-y-2">
                <Label htmlFor="prebook-quantity" className="text-sm font-bold text-[#0D2B1D]">
                  पिल्लांची संख्या <span className="text-destructive">*</span>
                </Label>
                <div className="grid grid-cols-4 gap-2">
                  {QUANTITY_PRESETS.map((preset) => {
                    const isActive = parsedQty === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setQuantityInput(String(preset));
                          if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: "" }));
                        }}
                        className={
                          isActive
                            ? "h-10 cursor-pointer rounded-lg border-2 border-[#145C36] bg-[#145C36] text-sm font-bold text-[#FAF7F0] tabular-nums transition-colors"
                            : "h-10 cursor-pointer rounded-lg border border-[#D8CEBC] bg-white text-sm font-bold text-[#0D2B1D] tabular-nums transition-colors hover:border-[#145C36]/60 hover:bg-[#EDF5F0]"
                        }
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
                <Input
                  id="prebook-quantity"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  placeholder="पिल्लांची संख्या टाका (किमान ५०)"
                  value={quantityInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuantityInput(val);
                    if (!val) {
                      setErrors((prev) => ({ ...prev, quantity: "" }));
                      return;
                    }
                    const num = Number.parseInt(val, 10);
                    if (!Number.isFinite(num) || num < MIN_CHICKS_ORDER) {
                      setErrors((prev) => ({
                        ...prev,
                        quantity: "किमान ५० पिल्लांची ऑर्डर आवश्यक आहे",
                      }));
                    } else if (errors.quantity) {
                      setErrors((prev) => ({ ...prev, quantity: "" }));
                    }
                  }}
                  className="h-11 rounded-xl border-[#D8CEBC] bg-white text-[15px] font-bold text-[#0D2B1D] tabular-nums placeholder:text-sm placeholder:font-medium placeholder:text-[#465B50]/70 focus-visible:border-[#0D2B1D] focus-visible:ring-[#D99B26]/40"
                />
                {errors.quantity && (
                  <p className="text-xs font-semibold text-destructive">{errors.quantity}</p>
                )}
              </div>

              {/* Village / Taluka / District */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="prebook-location"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <MapPin className="size-4 text-[#145C36]" aria-hidden="true" />
                  गाव / तालुका / जिल्हा <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="prebook-location"
                  type="text"
                  placeholder="तुमचे गाव, तालुका आणि जिल्हा लिहा"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (errors.location) setErrors((prev) => ({ ...prev, location: "" }));
                  }}
                  className="h-11 rounded-xl border-[#D8CEBC] bg-white text-[15px] text-[#0D2B1D] placeholder:text-sm placeholder:text-[#465B50]/70 focus-visible:border-[#0D2B1D] focus-visible:ring-[#D99B26]/40"
                />
                {errors.location && (
                  <p className="text-xs font-semibold text-destructive">{errors.location}</p>
                )}
              </div>

              <p className="rounded-xl border border-[#1B8A4B]/25 bg-[#1B8A4B]/8 px-3 py-2 text-center text-xs leading-relaxed font-medium text-[#145C36]">
                पुढील टप्प्यावर तुमची नोंदणी माहिती थेट WhatsApp ({WHATSAPP_DISPLAY}) वर पाठवण्यासाठी तयार
                होईल.
              </p>

              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#145C36] text-[15px] font-extrabold text-[#FAF7F0] shadow-soft transition-colors hover:bg-[#0D2B1D] focus-visible:ring-2 focus-visible:ring-[#D99B26] focus-visible:ring-offset-2"
              >
                <span>प्री-बुकिंग नोंदणी करा</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function UpcomingChicksPreBooking() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [incubatorOpen, setIncubatorOpen] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState<ChickBreedId>("sonali");
  const [selectedIncubatorModel, setSelectedIncubatorModel] = useState<IncubatorModelId>("60_eggs");
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (!carouselApi) return;
    const onSelect = () => setActiveSlide(carouselApi.selectedScrollSnap());
    onSelect();
    carouselApi.on("select", onSelect);
    carouselApi.on("reInit", onSelect);
    return () => {
      carouselApi.off("select", onSelect);
      carouselApi.off("reInit", onSelect);
    };
  }, [carouselApi]);

  const openModalForBreed = (breedId: ChickBreedId) => {
    setSelectedBreed(breedId);
    setOpen(true);
  };

  const openIncubatorModal = (modelId: IncubatorModelId) => {
    setSelectedIncubatorModel(modelId);
    setIncubatorOpen(true);
  };

  const sliderItems = [
    ...CHICK_BREEDS.map((breed) => ({
      kind: "breed" as const,
      id: breed.id,
      image: breed.image,
      imageAlt: breed.imageAlt,
      badge: text("प्री-बुकिंग सुरू", "प्री-बुकिंग शुरू", "Pre-Booking Open"),
      tag: breed.tag,
      title: breed.title,
      description: breed.description,
      metaNote: breed.availability,
      cta: text("प्री-बुकिंग करा →", "प्री-बुकिंग करें →", "Pre-Book Now →"),
      onAction: () => openModalForBreed(breed.id),
    })),
    ...THERMOCOL_INCUBATOR_MODELS.map((model) => ({
      kind: "incubator" as const,
      id: model.id,
      image: model.image,
      imageAlt: model.imageAlt,
      badge: model.badge,
      tag: model.tag,
      title: model.title,
      description: model.description,
      metaNote: model.metaNote,
      cta: text("ऑर्डर / चौकशी करा →", "ऑर्डर / पूछताछ करें →", "Order / Enquire →"),
      onAction: () => openIncubatorModal(model.modelId),
    })),
  ];

  return (
    <section
      id="chicks-prebooking"
      className="agri-section relative overflow-hidden border-t border-[#E6DFD3] bg-[#F5EFE2]"
    >
      {/* Subtle warm sunrise ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(244,201,93,0.18),transparent_70%)]"
      />

      <RevealOnScroll className="agri-wrap relative z-10">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="agri-kicker inline-flex items-center gap-1.5 text-[#8C6112]">
            <ShieldCheck className="size-4 text-[#16422D]" aria-hidden="true" />
            <span>
              {t(
                text(
                  "पिल्ली विक्री व प्री-बुकिंग सुरू",
                  "चूज़े बिक्री व प्री-बुकिंग शुरू",
                  "Chicks Sales & Pre-Booking Open",
                ),
              )}
            </span>
          </p>
          <h2 className="agri-title mt-2 font-extrabold text-[#0D2B1D] [text-wrap:balance]">
            {t(
              text(
                "🐣 प्रत्यक्ष फार्म उत्पादने — पिल्ली प्री-बुकिंग सुरू!",
                "🐣 प्रत्यक्ष फार्म उत्पाद — चूज़े प्री-बुकिंग शुरू!",
                "🐣 Real Farm Products — Chicks Pre-Booking Open!",
              ),
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#465B50] sm:text-base">
            {t(
              text(
                "खात्रीशीर व लसीकरण केलेली दर्जेदार पिल्ली (१ दिवसाची, १५ दिवसांची आणि १ महिन्याची) आगाऊ नोंदणी करून मिळवा. (किमान ऑर्डर: ५० पिल्ले)",
                "विश्वसनीय और टीकाकृत गुणवत्ता वाले चूज़े (१ दिन, १५ दिन और १ महीने के) पहले से बुक करके प्राप्त करें। (न्यूनतम ऑर्डर: ५० चूज़े)",
                "Reserve assured, vaccinated quality chicks (1 day, 15 days, and 1 month old) ahead of hatch day. (Minimum order: 50 chicks)",
              ),
            )}
          </p>
        </div>

        {/* Slider Controls Bar (Count + Swipe Hint + Arrow Buttons) */}
        <div className="mt-7 flex items-center justify-between gap-3 sm:mt-9">
          <p className="text-xs font-bold text-[#465B50] sm:text-sm">
            {t(
              text(
                `सर्व ${sliderItems.length} उत्पादने — डावीकडे-उजवीकडे सरकवा`,
                `सभी ${sliderItems.length} उत्पाद — बाएं-दाएं स्वाइप करें`,
                `All ${sliderItems.length} products — swipe left or right`,
              ),
            )}
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => carouselApi?.scrollPrev()}
              aria-label={t(text("मागील उत्पादन", "पिछला उत्पाद", "Previous product"))}
              className="size-10 rounded-full border-[#D8CEBC] bg-white text-[#0D2B1D] shadow-soft transition-colors hover:border-[#145C36] hover:bg-[#145C36] hover:text-[#FAF7F0] focus-visible:ring-2 focus-visible:ring-[#D99B26]"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => carouselApi?.scrollNext()}
              aria-label={t(text("पुढील उत्पादन", "अगला उत्पाद", "Next product"))}
              className="size-10 rounded-full border-[#D8CEBC] bg-white text-[#0D2B1D] shadow-soft transition-colors hover:border-[#145C36] hover:bg-[#145C36] hover:text-[#FAF7F0] focus-visible:ring-2 focus-visible:ring-[#D99B26]"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* Horizontal Movable Embla Carousel (1 + peek on mobile, 2 on tablet, 3 on desktop) */}
        <Carousel
          setApi={setCarouselApi}
          opts={{ align: "start", loop: true }}
          className="mt-4 w-full"
          aria-label={t(
            text(
              "प्रत्यक्ष फार्म उत्पादने व पिल्ली प्री-बुकिंग स्लायडर",
              "प्रत्यक्ष फार्म उत्पाद व चूज़े प्री-बुकिंग स्लाइडर",
              "Live farm products and chicks pre-booking carousel",
            ),
          )}
        >
          <CarouselContent className="-ml-4 py-1 sm:-ml-5">
            {sliderItems.map((item) => (
              <CarouselItem
                key={item.id}
                className="basis-[84%] pl-4 sm:basis-1/2 sm:pl-5 lg:basis-1/3"
              >
                <article
                  tabIndex={0}
                  className="card-lift-glow group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2D9C8] bg-white shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#16422D] to-[#0D2B1D]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 group-active:scale-105"
                    />
                    <span className="absolute top-3 left-3 z-10 rounded-full bg-[#145C36] px-3 py-1 text-xs font-bold text-[#FAF7F0] shadow-soft ring-1 ring-[#F4C95D]/40">
                      {t(item.badge)}
                    </span>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2B1D]/70 via-[#0D2B1D]/20 to-transparent"
                    />
                    <p className="pointer-events-none absolute bottom-3 left-4 text-xs font-semibold text-[#FAF7F0]">
                      {t(item.tag)}
                    </p>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg leading-snug font-extrabold text-[#0D2B1D]">
                      {t(item.title)}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#465B50]">
                      {t(item.description)}
                    </p>

                    <div className="mt-4 border-t border-[#EAE2D3] pt-3.5">
                      <p className="text-xs leading-relaxed font-semibold text-[#8C6112]">
                        {t(item.metaNote)}
                      </p>
                    </div>

                    <Button
                      type="button"
                      onClick={item.onAction}
                      className="mt-4 h-12 w-full rounded-xl bg-[#145C36] text-sm font-bold text-[#FAF7F0] shadow-soft transition-all duration-150 hover:bg-[#0D2B1D] hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#D99B26] focus-visible:ring-offset-2"
                    >
                      <span>{t(item.cta)}</span>
                    </Button>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Pagination Dots + Slide Counter */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label={t(text("उत्पादन निवडा", "उत्पाद चुनें", "Select product slide"))}
            >
              {sliderItems.map((item, index) => {
                const isActive = index === activeSlide;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={t(item.title)}
                    onClick={() => carouselApi?.scrollTo(index)}
                    className={
                      isActive
                        ? "h-2.5 w-8 cursor-pointer rounded-full bg-[#145C36] ring-2 ring-[#F4C95D]/60 transition-all duration-300"
                        : "size-2.5 cursor-pointer rounded-full bg-[#C9BFA9] transition-all duration-300 hover:bg-[#145C36]/60"
                    }
                  />
                );
              })}
            </div>
            <span className="text-xs font-bold text-[#465B50] tabular-nums">
              {activeSlide + 1} / {sliderItems.length}
            </span>
          </div>
        </Carousel>
      </RevealOnScroll>

      <ChickPreBookingDialog open={open} onOpenChange={setOpen} initialBreed={selectedBreed} />
      <IncubatorOrderDialog
        open={incubatorOpen}
        onOpenChange={setIncubatorOpen}
        initialModel={selectedIncubatorModel}
      />
    </section>
  );
}
