import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, MessageSquareHeart, PenLine, Quote } from "lucide-react";
import { useState, type FormEvent } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/lib/i18n";
import { reviewSchema } from "@/lib/reviews";
import { fetchApprovedReviews, submitPendingReview } from "@/lib/reviews.firebase";
import { StarPicker, Stars } from "./StarRating";

export function Reviews() {
  const t = useT();
  const { data: reviews = [], isPending } = useQuery({
    queryKey: ["reviews", "approved"],
    queryFn: fetchApprovedReviews,
  });
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="agri-kicker text-[#8C6112]">
            {t({ mr: "ग्राहकांचे अभिप्राय", hi: "ग्राहकों की समीक्षाएं", en: "Customer Reviews" })}
          </p>
          <h2 className="agri-title mt-1 text-[#0D2B1D]">
            {t({
              mr: "आमचे ग्राहक काय म्हणतात",
              hi: "हमारे ग्राहक क्या कहते हैं",
              en: "What our customers say",
            })}
          </h2>
        </div>

        <Button
          type="button"
          onClick={() => setFormOpen(true)}
          className="h-10 shrink-0 rounded-xl bg-[#0D2B1D] px-4 text-sm font-bold text-[#FAF7F0] shadow-soft transition-colors hover:bg-[#145C36] focus-visible:ring-2 focus-visible:ring-[#D99B26]"
        >
          <PenLine className="size-4 text-[#F4C95D]" aria-hidden="true" />
          <span>{t({ mr: "तुमचा अभिप्राय द्या", hi: "समीक्षा लिखें", en: "Write a Review" })}</span>
        </Button>
      </div>

      {isPending ? (
        <div className="mt-5 rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] px-6 py-5 text-center text-sm text-[#465B50]">
          {t({
            mr: "अभिप्राय लोड होत आहेत...",
            hi: "समीक्षाएं लोड हो रही हैं...",
            en: "Loading reviews...",
          })}
        </div>
      ) : reviews.length === 0 ? (
        <div className="mt-5 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] px-6 py-5 text-center sm:flex-row sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#0D2B1D] text-[#F4C95D] shadow-soft">
              <MessageSquareHeart className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-bold text-[#0D2B1D]">
                {t({
                  mr: "अजून अभिप्राय नाहीत — पहिला अभिप्राय तुमचा असू द्या!",
                  hi: "अभी कोई समीक्षा नहीं है — पहली समीक्षा आपकी हो!",
                  en: "No reviews yet — be the first to share yours!",
                })}
              </p>
              <p className="mt-0.5 text-xs text-[#465B50] sm:text-sm">
                {t({
                  mr: "तुमचा GavRan Farm चा अनुभव इतर शेतकऱ्यांशी शेअर करा.",
                  hi: "GavRan Farm का अपना अनुभव अन्य किसानों के साथ साझा करें।",
                  en: "Share your experience with GavRan Farm with fellow farmers.",
                })}
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="gold"
            onClick={() => setFormOpen(true)}
            className="h-10 shrink-0 rounded-xl px-5 text-sm font-bold shadow-soft"
          >
            {t({ mr: "पहिला अभिप्राय लिहा", hi: "पहली समीक्षा लिखें", en: "Be the First" })}
          </Button>
        </div>
      ) : (
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li
              key={r.id}
              className="flex flex-col rounded-2xl border border-[#E6DFD3] bg-[#FAF7F0] p-5 shadow-soft"
            >
              <div className="flex items-center justify-between gap-2">
                <Quote className="size-5 text-[#D99B26]" aria-hidden="true" />
                <Stars value={r.rating} />
              </div>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#11291E]/90">{r.comment}</p>
              <div className="mt-4 border-t border-[#E6DFD3] pt-3">
                <p className="text-sm font-bold text-[#0D2B1D]">{r.name}</p>
                <p className="text-xs text-[#465B50]">{r.place}</p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ReviewFormDialog open={formOpen} onOpenChange={setFormOpen} />
    </div>
  );
}

function ReviewFormDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    const parsed = reviewSchema.safeParse({ name, place, rating, comment });
    if (!parsed.success) {
      setError(
        t({
          mr: "कृपया नाव, गाव/शहर, स्टार आणि किमान 3 अक्षरांचा अभिप्राय भरा.",
          hi: "कृपया नाम, गाँव/शहर, स्टार और कम से कम 3 अक्षरों की समीक्षा लिखें।",
          en: "Please fill in your name, village/city, stars and a comment of at least 3 letters.",
        }),
      );
      return;
    }
    setState("sending");
    try {
      await submitPendingReview(parsed.data);
    } catch {
      setState("idle");
      setError(
        t({
          mr: "अभिप्राय पाठवता आला नाही. पुन्हा प्रयत्न करा.",
          hi: "समीक्षा भेजी नहीं जा सकी। कृपया फिर से प्रयास करें।",
          en: "Could not send your review. Please try again.",
        }),
      );
      return;
    }
    setState("done");
    setName("");
    setPlace("");
    setRating(5);
    setComment("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md overflow-hidden rounded-3xl border-2 border-[#D99B26]/60 bg-[#FAF7F0] p-0 text-[#0D2B1D] shadow-lift">
        <div className="bg-gradient-to-br from-[#0D2B1D] via-[#123926] to-[#16422D] px-6 pt-6 pb-5 text-[#FAF7F0]">
          <DialogHeader className="pr-6 text-left">
            <DialogTitle className="text-xl font-extrabold text-[#F4C95D]">
              {t({ mr: "तुमचा अभिप्राय द्या", hi: "अपनी समीक्षा लिखें", en: "Write a Review" })}
            </DialogTitle>
            <DialogDescription className="text-xs text-[#FAF7F0]/80 sm:text-sm">
              {t({
                mr: "तपासणीनंतर तुमचा अभिप्राय वेबसाईटवर प्रसिद्ध केला जाईल.",
                hi: "जाँच के बाद आपकी समीक्षा वेबसाइट पर प्रकाशित की जाएगी।",
                en: "Your review will appear publicly after verification.",
              })}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={onSubmit} className="space-y-3.5 px-6 py-5">
          {state === "done" ? (
            <div
              role="status"
              className="rounded-2xl border border-[#1B8A4B]/30 bg-[#1B8A4B]/10 p-5"
            >
              <CheckCircle2 className="size-7 text-[#1B8A4B]" />
              <p className="mt-2 text-sm font-bold text-[#0D2B1D]">
                {t({
                  mr: "धन्यवाद! तुमचा अभिप्राय सुरक्षितपणे जतन झाला आहे आणि तपासणीनंतर प्रसिद्ध केला जाईल.",
                  hi: "धन्यवाद! आपकी समीक्षा सुरक्षित रूप से सहेजी गई है और जाँच के बाद प्रकाशित की जाएगी।",
                  en: "Thank you! Your review is safely saved and will be published after owner approval.",
                })}
              </p>
              <div className="mt-3 flex items-center gap-4 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setState("idle")}
                  className="cursor-pointer text-[#8C6112] underline underline-offset-4"
                >
                  {t({
                    mr: "आणखी एक अभिप्राय लिहा",
                    hi: "एक और समीक्षा लिखें",
                    en: "Write another review",
                  })}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="cursor-pointer text-[#465B50] underline underline-offset-4"
                >
                  {t({ mr: "बंद करा", hi: "बंद करें", en: "Close" })}
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <Label htmlFor="rv-name" className="text-xs font-bold text-[#0D2B1D]">
                    {t({ mr: "नाव", hi: "नाम", en: "Name" })}
                  </Label>
                  <Input
                    id="rv-name"
                    value={name}
                    maxLength={80}
                    onChange={(e) => setName(e.target.value)}
                    className="h-10 rounded-xl border-[#D8CEBC] bg-white"
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="rv-place" className="text-xs font-bold text-[#0D2B1D]">
                    {t({ mr: "गाव / शहर", hi: "गाँव / शहर", en: "Village / City" })}
                  </Label>
                  <Input
                    id="rv-place"
                    value={place}
                    maxLength={80}
                    onChange={(e) => setPlace(e.target.value)}
                    className="h-10 rounded-xl border-[#D8CEBC] bg-white"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-bold text-[#0D2B1D]">
                  {t({ mr: "स्टार रेटिंग", hi: "स्टार रेटिंग", en: "Star Rating" })}
                </Label>
                <StarPicker
                  value={rating}
                  onChange={setRating}
                  label={t({ mr: "स्टार रेटिंग", hi: "स्टार रेटिंग", en: "Star Rating" })}
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="rv-comment" className="text-xs font-bold text-[#0D2B1D]">
                  {t({ mr: "अभिप्राय", hi: "समीक्षा", en: "Comment" })}
                </Label>
                <Textarea
                  id="rv-comment"
                  rows={3}
                  value={comment}
                  maxLength={1000}
                  onChange={(e) => setComment(e.target.value)}
                  className="rounded-xl border-[#D8CEBC] bg-white"
                />
              </div>
              {error && <p className="text-xs font-semibold text-destructive">{error}</p>}
              <Button
                type="submit"
                variant="farm"
                size="lg"
                className="h-11 w-full rounded-xl font-bold"
                disabled={state === "sending"}
              >
                {state === "sending"
                  ? t({ mr: "पाठवत आहे...", hi: "भेज रहे हैं...", en: "Sending..." })
                  : t({ mr: "अभिप्राय पाठवा", hi: "समीक्षा भेजें", en: "Submit Review" })}
              </Button>
            </>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
