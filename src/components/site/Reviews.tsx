import { useSuspenseQuery } from "@tanstack/react-query";
import { CheckCircle2, MessageSquareHeart, Quote } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/i18n";
import { pendingReview, reviewSchema } from "@/lib/reviews";
import { approvedReviewsQuery } from "@/lib/reviews.queries";
import { SectionHeading } from "./PageBanner";
import { StarPicker, Stars } from "./StarRating";

export function Reviews() {
  const t = useT();
  const { data: reviews } = useSuspenseQuery(approvedReviewsQuery());

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div>
        <SectionHeading
          eyebrow={t({ mr: "ग्राहकांचे अभिप्राय", hi: "ग्राहकों की समीक्षाएं", en: "Customer Reviews" })}
          title={t({
            mr: "आमचे ग्राहक काय म्हणतात",
            hi: "हमारे ग्राहक क्या कहते हैं",
            en: "What our customers say",
          })}
        />
        {reviews.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border bg-card/70 p-10 text-center text-muted-foreground">
            <MessageSquareHeart className="mx-auto size-10 text-primary" />
            <p className="mt-3 text-lg">
              {t({
                mr: "अजून अभिप्राय नाहीत. पहिला अभिप्राय तुमचा असू द्या!",
                hi: "अभी कोई समीक्षा नहीं है। पहली समीक्षा आपकी हो!",
                en: "No reviews yet. Be the first to share yours!",
              })}
            </p>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2">
            {reviews.map((r) => (
              <li key={r.id} className="flex flex-col rounded-lg bg-card p-6 shadow-soft">
                <Quote className="size-7 text-gold" />
                <p className="mt-2 flex-1 text-foreground/85">{r.comment}</p>
                <div className="mt-4 flex items-end justify-between gap-3 border-t border-border pt-4">
                  <div>
                    <p className="font-bold text-primary">{r.name}</p>
                    <p className="text-sm text-muted-foreground">{r.place}</p>
                  </div>
                  <Stars value={r.rating} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
      <ReviewForm />
    </div>
  );
}

function ReviewForm() {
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
    const { error: insertError } = await supabase
      .from("reviews")
      .insert(pendingReview(parsed.data));
    if (insertError) {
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
    <form onSubmit={onSubmit} className="h-fit space-y-4 rounded-lg bg-card p-7 shadow-lift">
      <h3 className="text-2xl text-primary">
        {t({ mr: "तुमचा अभिप्राय द्या", hi: "अपनी समीक्षा लिखें", en: "Write a Review" })}
      </h3>
      {state === "done" ? (
        <div role="status" className="rounded-2xl bg-secondary p-5 text-secondary-foreground">
          <CheckCircle2 className="size-7 text-primary" />
          <p className="mt-2 font-semibold">
            {t({
              mr: "धन्यवाद! तुमचा अभिप्राय तपासणीनंतर प्रसिद्ध केला जाईल.",
              hi: "धन्यवाद! आपकी समीक्षा जाँच के बाद प्रकाशित की जाएगी।",
              en: "Thank you! Your review will be published after approval.",
            })}
          </p>
          <Button
            type="button"
            variant="link"
            className="mt-2 px-0"
            onClick={() => setState("idle")}
          >
            {t({
              mr: "आणखी एक अभिप्राय लिहा",
              hi: "एक और समीक्षा लिखें",
              en: "Write another review",
            })}
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-1.5">
            <Label htmlFor="rv-name">{t({ mr: "नाव", hi: "नाम", en: "Name" })}</Label>
            <Input
              id="rv-name"
              value={name}
              maxLength={80}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="rv-place">
              {t({ mr: "गाव / शहर", hi: "गाँव / शहर", en: "Village / City" })}
            </Label>
            <Input
              id="rv-place"
              value={place}
              maxLength={80}
              onChange={(e) => setPlace(e.target.value)}
            />
          </div>
          <div className="space-y-1.5">
            <Label>{t({ mr: "स्टार रेटिंग", hi: "स्टार रेटिंग", en: "Star Rating" })}</Label>
            <StarPicker
              value={rating}
              onChange={setRating}
              label={t({ mr: "स्टार रेटिंग", hi: "स्टार रेटिंग", en: "Star Rating" })}
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="rv-comment">{t({ mr: "अभिप्राय", hi: "समीक्षा", en: "Comment" })}</Label>
            <Textarea
              id="rv-comment"
              rows={4}
              value={comment}
              maxLength={1000}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
          {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
          <Button
            type="submit"
            variant="farm"
            size="xl"
            className="w-full"
            disabled={state === "sending"}
          >
            {state === "sending"
              ? t({ mr: "पाठवत आहे...", hi: "भेज रहे हैं...", en: "Sending..." })
              : t({ mr: "अभिप्राय पाठवा", hi: "समीक्षा भेजें", en: "Submit Review" })}
          </Button>
        </>
      )}
    </form>
  );
}
