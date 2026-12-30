import { ArrowRight, Box, Check, CheckCircle2, MapPin, Phone, User } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Button } from "@/components/ui/button";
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
  incubatorOrderMessage,
  isValidIndianMobile,
  normalizeIndianMobile,
  whatsappLink,
  type IncubatorOrderPayload,
} from "@/lib/site";

export type IncubatorModelId = "60_eggs" | "120_eggs";

export const INCUBATOR_60_IMAGE = "/assets/aistudio/IMG-20261230-WA0007_6a0aa17e.jpg";
export const INCUBATOR_120_IMAGE = "/assets/aistudio/IMG-20261230-WA0008_fdd5e581.jpg";

export type ThermocolIncubatorModel = {
  id: string;
  modelId: IncubatorModelId;
  selectLabel: string;
  image: string;
  imageAlt: string;
  title: ReturnType<typeof text>;
  badge: ReturnType<typeof text>;
  tag: ReturnType<typeof text>;
  description: ReturnType<typeof text>;
  metaNote: ReturnType<typeof text>;
};

export const THERMOCOL_INCUBATOR_MODELS: readonly ThermocolIncubatorModel[] = [
  {
    id: "thermocol-incubator-60",
    modelId: "60_eggs",
    selectLabel: "६० अंडी क्षमता",
    image: INCUBATOR_60_IMAGE,
    imageAlt: "थर्माकोल इंक्युबेटर (६० अंडी क्षमता) — GavRan Farm",
    title: text(
      "थर्माकोल इंक्युबेटर (६० अंडी क्षमता)",
      "थर्माकोल इनक्यूबेटर (६० अंडा क्षमता)",
      "Thermocol Incubator (60 Eggs Capacity)",
    ),
    badge: text("ऑर्डर सुरू", "ऑर्डर शुरू", "Orders Open"),
    tag: text("६० अंडी क्षमता", "६० अंडा क्षमता", "60 Eggs Capacity"),
    description: text(
      "ऑटोमॅटिक तापमान नियंत्रण (Digital Controller), कमी वीज वापर आणि उत्तम उबवण क्षमता. घरच्या घरी व छोट्या बॅचसाठी अत्यंत उपयुक्त व किफायतशीर यंत्र.",
      "ऑटोमैटिक तापमान नियंत्रण (Digital Controller), कम बिजली खपत और उत्तम हैचिंग क्षमता। घर और छोटे बैच के लिए अत्यंत उपयोगी व किफायती यंत्र।",
      "Automatic digital temperature controller, low power use, and strong hatch rate. Compact and economical for home and small batches.",
    ),
    metaNote: text(
      "क्षमता: ६० अंडी • डिजिटल कंट्रोलर • कमी वीज वापर",
      "क्षमता: ६० अंडे • डिजिटल कंट्रोलर • कम बिजली खपत",
      "Capacity: 60 eggs • Digital controller • Low power",
    ),
  },
  {
    id: "thermocol-incubator-120",
    modelId: "120_eggs",
    selectLabel: "१२० अंडी क्षमता",
    image: INCUBATOR_120_IMAGE,
    imageAlt: "थर्माकोल इंक्युबेटर (१२० अंडी क्षमता) — GavRan Farm",
    title: text(
      "थर्माकोल इंक्युबेटर (१२० अंडी क्षमता)",
      "थर्माकोल इनक्यूबेटर (१२० अंडा क्षमता)",
      "Thermocol Incubator (120 Eggs Capacity)",
    ),
    badge: text("ऑर्डर सुरू", "ऑर्डर शुरू", "Orders Open"),
    tag: text("१२० अंडी क्षमता", "१२० अंडा क्षमता", "120 Eggs Capacity"),
    description: text(
      "मोठ्या बॅचसाठी खास डिझाइन केलेले यंत्र. डिजिटल XH-W3001 तापमान कंट्रोलर, दुहेरी पारदर्शक खिडकी, कमी वीज वापर आणि उत्तम उबवण क्षमता.",
      "बड़े बैच के लिए विशेष रूप से डिज़ाइन किया गया यंत्र। डिजिटल XH-W3001 तापमान कंट्रोलर, दोहरी पारदर्शी खिड़की, कम बिजली खपत और उत्तम हैचिंग क्षमता।",
      "Designed for larger batches with a digital XH-W3001 temperature controller, dual viewing windows, low power use, and reliable hatch rate.",
    ),
    metaNote: text(
      "क्षमता: १२० अंडी • डिजिटल XH-W3001 कंट्रोलर • दुहेरी खिडकी",
      "क्षमता: १२० अंडे • डिजिटल XH-W3001 कंट्रोलर • दोहरी खिड़की",
      "Capacity: 120 eggs • Digital XH-W3001 controller • Dual window",
    ),
  },
] as const;

type FormErrors = {
  fullName?: string;
  mobile?: string;
  quantity?: string;
  location?: string;
};

export function IncubatorOrderDialog({
  open,
  onOpenChange,
  initialModel = "60_eggs",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialModel?: IncubatorModelId;
}) {
  const t = useT();
  const [selectedModel, setSelectedModel] = useState<IncubatorModelId>(initialModel);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [quantityInput, setQuantityInput] = useState("");
  const [location, setLocation] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<IncubatorOrderPayload | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedModel(initialModel);
      setErrors({});
      setSubmitted(null);
    }
  }, [open, initialModel]);

  const resetForAnother = () => {
    setSubmitted(null);
    setErrors({});
  };

  const cleanMobile = normalizeIndianMobile(mobile);
  const mobileValid = isValidIndianMobile(cleanMobile);
  const parsedQty = Number.parseInt(quantityInput, 10);
  const activeModelMeta =
    THERMOCOL_INCUBATOR_MODELS.find((m) => m.modelId === selectedModel) ??
    THERMOCOL_INCUBATOR_MODELS[0]!;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "कृपया तुमचे पूर्ण नाव लिहा.";
    }
    if (!mobileValid) {
      nextErrors.mobile = "कृपया योग्य 10-अंकी मोबाईल नंबर टाका.";
    }
    if (!Number.isFinite(parsedQty) || parsedQty < 1) {
      nextErrors.quantity = "कृपया किमान १ नग संख्या टाका.";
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
      modelLabel: activeModelMeta.selectLabel,
      quantity: parsedQty,
      location: location.trim(),
    });
  };

  const submittedWhatsappUrl = submitted
    ? whatsappLink(incubatorOrderMessage(submitted))
    : whatsappLink();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[90svh] max-w-md overflow-y-auto rounded-3xl border-2 border-[#D99B26]/65 bg-[#FAF7F0] p-0 text-[#0D2B1D] shadow-lift"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="bg-gradient-to-br from-[#0D2B1D] via-[#123926] to-[#16422D] px-6 pt-6 pb-5 text-[#FAF7F0]">
          <DialogHeader className="pr-6 text-left">
            <DialogTitle className="text-xl leading-snug font-extrabold text-[#F4C95D] sm:text-2xl">
              इंक्युबेटर ऑर्डर फॉर्म
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs leading-relaxed text-[#FAF7F0]/85 sm:text-sm">
              थर्माकोल अंडी उबवणी यंत्र (६० अंडी क्षमता | १२० अंडी क्षमता) ऑर्डर / चौकशीसाठी माहिती भरा.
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
                    तुमची इंक्युबेटर ऑर्डर नोंदणी यशस्वी झाली आहे! आमची टीम लवकरच तुमच्याशी संपर्क साधेल.
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#E6DFD3] rounded-2xl border border-[#E6DFD3] bg-white px-4 py-1 text-sm">
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">ग्राहकाचे नाव</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.fullName}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">मोबाईल नंबर</dt>
                  <dd className="font-bold text-[#0D2B1D] tabular-nums">+91 {submitted.mobile}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">इंक्युबेटर मॉडेल</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.modelLabel}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2.5">
                  <dt className="text-[#465B50]">नग संख्या</dt>
                  <dd className="font-bold text-[#145C36] tabular-nums">{submitted.quantity} नग</dd>
                </div>
                <div className="flex items-start justify-between gap-3 py-2.5">
                  <dt className="shrink-0 text-[#465B50]">गाव / तालुका / जिल्हा</dt>
                  <dd className="text-right font-bold text-[#0D2B1D]">{submitted.location}</dd>
                </div>
              </dl>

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
                  htmlFor="incubator-full-name"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <User className="size-4 text-[#145C36]" aria-hidden="true" />
                  ग्राहकाचे पूर्ण नाव <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="incubator-full-name"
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
                  htmlFor="incubator-mobile"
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
                    id="incubator-mobile"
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

              {/* Model Selector + Live Photo Preview */}
              <div className="space-y-2">
                <Label
                  htmlFor="incubator-model"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <Box className="size-4 text-[#145C36]" aria-hidden="true" />
                  इंक्युबेटर मॉडेल निवडा <span className="text-destructive">*</span>
                </Label>
                <div className="flex items-center gap-3 rounded-2xl border border-[#E2D9C8] bg-white p-2.5">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-[#0D2B1D]">
                    <img
                      src={activeModelMeta.image}
                      alt={activeModelMeta.imageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#0D2B1D]">
                      {t(activeModelMeta.title)}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug font-semibold text-[#8C6112]">
                      {t(activeModelMeta.metaNote)}
                    </p>
                  </div>
                </div>
                <select
                  id="incubator-model"
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value as IncubatorModelId)}
                  className="h-11 w-full cursor-pointer rounded-xl border border-[#D8CEBC] bg-white px-3 text-[15px] font-semibold text-[#0D2B1D] transition-colors focus:border-[#0D2B1D] focus:outline-none focus:ring-2 focus:ring-[#D99B26]/35"
                >
                  {THERMOCOL_INCUBATOR_MODELS.map((model) => (
                    <option key={model.modelId} value={model.modelId}>
                      {model.selectLabel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="space-y-1.5">
                <Label htmlFor="incubator-quantity" className="text-sm font-bold text-[#0D2B1D]">
                  नग संख्या (Quantity) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="incubator-quantity"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  placeholder="किती नग हवे आहेत ते लिहा"
                  value={quantityInput}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuantityInput(val);
                    if (!val) {
                      setErrors((prev) => ({ ...prev, quantity: "" }));
                      return;
                    }
                    const num = Number.parseInt(val, 10);
                    if (!Number.isFinite(num) || num < 1) {
                      setErrors((prev) => ({
                        ...prev,
                        quantity: "कृपया किमान १ नग संख्या टाका.",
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
                  htmlFor="incubator-location"
                  className="flex items-center gap-1.5 text-sm font-bold text-[#0D2B1D]"
                >
                  <MapPin className="size-4 text-[#145C36]" aria-hidden="true" />
                  गाव / तालुका / जिल्हा <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="incubator-location"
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
                पुढील टप्प्यावर तुमची ऑर्डर माहिती थेट WhatsApp ({WHATSAPP_DISPLAY}) वर पाठवण्यासाठी तयार
                होईल.
              </p>

              <Button
                type="submit"
                className="h-12 w-full rounded-xl bg-[#145C36] text-[15px] font-extrabold text-[#FAF7F0] shadow-soft transition-colors hover:bg-[#0D2B1D] focus-visible:ring-2 focus-visible:ring-[#D99B26] focus-visible:ring-offset-2"
              >
                <span>ऑर्डर नोंदणी करा</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
