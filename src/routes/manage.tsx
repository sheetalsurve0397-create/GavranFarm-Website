import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, EyeOff, LogOut, RefreshCw, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";
import { BackHomeBar } from "@/components/site/BackHomeBar";
import { Stars } from "@/components/site/StarRating";
import { Button } from "@/components/ui/button";
import { useFirebaseAuth } from "@/lib/firebase-auth";
import { useT } from "@/lib/i18n";
import { countPending } from "@/lib/reviews";
import {
  approveReview,
  deleteReview,
  fetchAllReviewsForOwner,
  hideReview,
} from "@/lib/reviews.firebase";

export const Route = createFileRoute("/manage")({
  head: () => ({
    meta: [
      { title: "फार्म कार्यालय | GavRan Farm" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ManagePage,
});

function ManagePage() {
  const t = useT();
  const queryClient = useQueryClient();
  const { authReady, user, isOwner, signingIn, signInWithGoogle, signOutFirebase } =
    useFirebaseAuth();

  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reviewsQuery = useQuery({
    queryKey: ["owner-reviews", user?.uid ?? "none"],
    enabled: authReady && isOwner,
    queryFn: fetchAllReviewsForOwner,
    retry: false,
  });

  const list = reviewsQuery.data ?? [];
  const pendingCount = countPending(list);

  const refreshAll = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["owner-reviews"] }),
      queryClient.invalidateQueries({ queryKey: ["reviews", "approved"] }),
    ]);
  };

  const handleSignIn = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch {
      setError(
        t({
          mr: "प्रवेश पूर्ण झाला नाही. कृपया पुन्हा प्रयत्न करा.",
          hi: "प्रवेश पूरा नहीं हुआ। कृपया फिर से प्रयास करें।",
          en: "Sign-in was not completed. Please try again.",
        }),
      );
    }
  };

  const handleSignOut = async () => {
    setError(null);
    setConfirmDeleteId(null);
    await signOutFirebase();
    queryClient.removeQueries({ queryKey: ["owner-reviews"] });
  };

  const handleApprove = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await approveReview(id);
      await refreshAll();
    } catch {
      setError(
        t({
          mr: "अभिप्राय मंजूर करता आला नाही. कृपया पुन्हा प्रयत्न करा.",
          hi: "समीक्षा स्वीकृत नहीं हो सकी। कृपया फिर से प्रयास करें।",
          en: "Could not approve this review. Please try again.",
        }),
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleHide = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await hideReview(id);
      await refreshAll();
    } catch {
      setError(
        t({
          mr: "अभिप्राय लपवता आला नाही. कृपया पुन्हा प्रयत्न करा.",
          hi: "समीक्षा छिपाई नहीं जा सकी। कृपया फिर से प्रयास करें।",
          en: "Could not hide this review. Please try again.",
        }),
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setError(null);
    try {
      await deleteReview(id);
      setConfirmDeleteId(null);
      await refreshAll();
    } catch {
      setError(
        t({
          mr: "अभिप्राय हटवता आला नाही. कृपया पुन्हा प्रयत्न करा.",
          hi: "समीक्षा हटाई नहीं जा सकी। कृपया फिर से प्रयास करें।",
          en: "Could not delete this review. Please try again.",
        }),
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <BackHomeBar dark />
      <section className="warm-sand-canvas min-h-[70vh] py-10 sm:py-14">
        <div className="agri-wrap max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-[#D99B26]/45 bg-[#FAF7F0] shadow-lift">
            <div className="bg-gradient-to-br from-[#0D2B1D] via-[#123926] to-[#16422D] px-6 py-6 text-[#FAF7F0] sm:px-8">
              <div className="flex items-center gap-2.5 text-[#F4C95D]">
                <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
                <h1 className="text-xl font-extrabold sm:text-2xl">
                  {t({
                    mr: "फार्म कार्यालय — अभिप्राय नियंत्रण",
                    hi: "फार्म कार्यालय — समीक्षा नियंत्रण",
                    en: "Farm Desk — Review Moderation",
                  })}
                </h1>
              </div>
              <p className="mt-1.5 text-xs text-[#FAF7F0]/80 sm:text-sm">
                {t({
                  mr: "सर्व अभिप्राय कायमस्वरूपी सुरक्षित जतन केले जातात. येथून ते मंजूर, लपवू किंवा कायम हटवू शकता.",
                  hi: "सभी समीक्षाएं स्थायी रूप से सुरक्षित सहेजी जाती हैं। यहाँ से उन्हें स्वीकृत, छिपा या हटा सकते हैं।",
                  en: "All reviews are permanently stored. Approve, hide, or delete submissions here.",
                })}
              </p>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              {!authReady ? (
                <p className="text-sm text-[#465B50]">
                  {t({ mr: "तपासत आहे...", hi: "जाँच रहे हैं...", en: "Checking access..." })}
                </p>
              ) : !user ? (
                <div className="space-y-4 rounded-2xl border border-[#E6DFD3] bg-white p-6 text-center">
                  <p className="text-sm font-medium text-[#11291E]">
                    {t({
                      mr: "हा विभाग फक्त अधिकृत खात्यासाठी आहे. पुढे जाण्यासाठी Google ने प्रवेश करा.",
                      hi: "यह अनुभाग केवल अधिकृत खाते के लिए है। आगे बढ़ने के लिए Google से प्रवेश करें।",
                      en: "This desk is restricted to the authorized account. Continue with Google to access it.",
                    })}
                  </p>
                  <Button
                    type="button"
                    variant="farm"
                    disabled={signingIn}
                    onClick={handleSignIn}
                    className="h-11 rounded-xl px-6 font-bold"
                  >
                    <ShieldCheck className="size-4 text-[#F4C95D]" aria-hidden="true" />
                    <span>
                      {signingIn
                        ? t({
                            mr: "प्रवेश होत आहे...",
                            hi: "प्रवेश हो रहा है...",
                            en: "Signing in...",
                          })
                        : t({
                            mr: "Google ने पुढे जा",
                            hi: "Google से आगे बढ़ें",
                            en: "Continue with Google",
                          })}
                    </span>
                  </Button>
                </div>
              ) : !isOwner ? (
                <div className="space-y-4 rounded-2xl border border-destructive/30 bg-destructive/5 p-6 text-center">
                  <p className="text-sm font-semibold text-destructive">
                    {t({
                      mr: "या खात्याला या विभागाचा प्रवेश नाही.",
                      hi: "इस खाते को इस अनुभाग तक पहुँच नहीं है।",
                      en: "This account does not have access to this desk.",
                    })}
                  </p>
                  <p className="text-xs text-[#465B50]">{user.email}</p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleSignOut}
                    className="h-10 rounded-xl"
                  >
                    <LogOut className="size-4" aria-hidden="true" />
                    <span>{t({ mr: "बाहेर पडा", hi: "लॉगआउट", en: "Sign out" })}</span>
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD3] bg-white px-4 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0D2B1D]">{user.email}</p>
                      <p className="text-xs text-[#465B50]">
                        {t({
                          mr: `एकूण: ${list.length} · प्रलंबित: ${pendingCount}`,
                          hi: `कुल: ${list.length} · लंबित: ${pendingCount}`,
                          en: `Total: ${list.length} · Pending: ${pendingCount}`,
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => void reviewsQuery.refetch()}
                        disabled={reviewsQuery.isFetching}
                        className="h-9 rounded-lg"
                      >
                        <RefreshCw
                          className={`size-3.5 ${reviewsQuery.isFetching ? "animate-spin" : ""}`}
                          aria-hidden="true"
                        />
                        <span>{t({ mr: "ताजे करा", hi: "रिफ्रेश", en: "Refresh" })}</span>
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleSignOut}
                        className="h-9 rounded-lg"
                      >
                        <LogOut className="size-3.5" aria-hidden="true" />
                        <span>{t({ mr: "बाहेर पडा", hi: "लॉगआउट", en: "Sign out" })}</span>
                      </Button>
                    </div>
                  </div>

                  {reviewsQuery.isPending && (
                    <p role="status" className="text-sm text-[#465B50]">
                      {t({
                        mr: "अभिप्राय आणत आहे...",
                        hi: "समीक्षाएं ला रहे हैं...",
                        en: "Loading reviews...",
                      })}
                    </p>
                  )}

                  {reviewsQuery.isError && (
                    <p role="alert" className="text-sm font-semibold text-destructive">
                      {t({
                        mr: "अभिप्राय आणता आले नाहीत. कृपया पुन्हा प्रयत्न करा.",
                        hi: "समीक्षाएं लोड नहीं हो सकीं। कृपया फिर से प्रयास करें।",
                        en: "Could not load reviews. Please try again.",
                      })}
                    </p>
                  )}

                  {!reviewsQuery.isPending && !reviewsQuery.isError && list.length === 0 && (
                    <div className="rounded-2xl border border-[#E6DFD3] bg-white p-6 text-center text-sm text-[#465B50]">
                      {t({
                        mr: "अजून कोणताही अभिप्राय आला नाही.",
                        hi: "अभी तक कोई समीक्षा नहीं आई है।",
                        en: "No reviews submitted yet.",
                      })}
                    </div>
                  )}

                  {list.length > 0 && (
                    <ul className="space-y-3">
                      {list.map((r) => {
                        const isBusy = busyId === r.id;
                        const confirming = confirmDeleteId === r.id;
                        return (
                          <li
                            key={r.id}
                            className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-soft"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-bold text-[#0D2B1D]">{r.name}</span>
                                <span className="text-xs text-[#465B50]">{r.place}</span>
                                <Stars value={r.rating} />
                              </div>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                  r.status === "pending"
                                    ? "bg-[#F4C95D]/40 text-[#6B4A08]"
                                    : "bg-[#1B8A4B]/15 text-[#145C36]"
                                }`}
                              >
                                {r.status === "pending"
                                  ? t({ mr: "प्रलंबित", hi: "लंबित", en: "Pending" })
                                  : t({ mr: "मंजूर", hi: "स्वीकृत", en: "Approved" })}
                              </span>
                            </div>
                            <p className="mt-2 text-sm leading-relaxed text-[#11291E]/90">
                              {r.comment}
                            </p>
                            <div className="mt-3 flex flex-wrap items-center justify-end gap-2 border-t border-[#E6DFD3]/80 pt-3">
                              {r.status === "pending" ? (
                                <Button
                                  type="button"
                                  variant="farm"
                                  size="sm"
                                  disabled={busyId !== null}
                                  onClick={() => void handleApprove(r.id)}
                                  className="h-9 rounded-lg"
                                >
                                  <Check className="size-3.5" aria-hidden="true" />
                                  <span>
                                    {isBusy
                                      ? t({ mr: "थांबा...", hi: "रुकें...", en: "Saving..." })
                                      : t({ mr: "मंजूर करा", hi: "स्वीकृत करें", en: "Approve" })}
                                  </span>
                                </Button>
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  disabled={busyId !== null}
                                  onClick={() => void handleHide(r.id)}
                                  className="h-9 rounded-lg"
                                >
                                  <EyeOff className="size-3.5" aria-hidden="true" />
                                  <span>{t({ mr: "लपवा", hi: "छिपाएं", en: "Hide" })}</span>
                                </Button>
                              )}

                              {confirming ? (
                                <>
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    disabled={busyId !== null}
                                    onClick={() => void handleDelete(r.id)}
                                    className="h-9 rounded-lg"
                                  >
                                    <Trash2 className="size-3.5" aria-hidden="true" />
                                    <span>
                                      {isBusy
                                        ? t({
                                            mr: "हटवत आहे...",
                                            hi: "हटा रहे हैं...",
                                            en: "Deleting...",
                                          })
                                        : t({
                                            mr: "होय, कायम हटवा",
                                            hi: "हाँ, हटाएँ",
                                            en: "Confirm Delete",
                                          })}
                                    </span>
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    disabled={busyId !== null}
                                    onClick={() => setConfirmDeleteId(null)}
                                    className="h-9 rounded-lg"
                                  >
                                    {t({ mr: "रद्द करा", hi: "रद्द करें", en: "Cancel" })}
                                  </Button>
                                </>
                              ) : (
                                <Button
                                  type="button"
                                  variant="outline"
                                  size="sm"
                                  disabled={busyId !== null}
                                  onClick={() => setConfirmDeleteId(r.id)}
                                  className="h-9 rounded-lg border-destructive/40 text-destructive hover:bg-destructive/10"
                                >
                                  <Trash2 className="size-3.5" aria-hidden="true" />
                                  <span>{t({ mr: "हटवा", hi: "हटाएँ", en: "Delete" })}</span>
                                </Button>
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              )}

              {error && (
                <p role="alert" className="text-center text-xs font-semibold text-destructive">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
