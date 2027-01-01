import { FARM_ADDRESS, whatsappLink, whatsappSupportMessage } from "@/lib/site";
import { localBusinessJsonLd } from "@/lib/seo";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

import appCss from "../styles.css?url";
import { LanguageProvider } from "../lib/i18n";
import { SiteHeader } from "../components/site/SiteHeader";
import { SiteFooter } from "../components/site/SiteFooter";
import { FloatingWhatsApp } from "../components/site/FloatingWhatsApp";
import { MobileViewGuard } from "../components/site/MobileViewGuard";
import { WhatsAppIcon } from "../components/site/WhatsAppIcon";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { PaymentModalProvider } from "../components/agri/PaymentModalProvider";
import { FirebaseAuthProvider } from "../lib/firebase-auth";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#FAF7F0] px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-[#E6DFD3] bg-white p-8 text-center shadow-lift sm:p-10">
        <img
          src="/gavranfarm-logo.jpg"
          width="68"
          height="68"
          alt="GavRan Farm logo"
          className="mx-auto size-16 rounded-full border-2 border-[#D99B26]"
        />
        <p className="mt-4 text-6xl font-extrabold tracking-tight text-[#0D2B1D] tabular-nums">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[#0D2B1D] sm:text-3xl">
          हे पान सापडले नाही
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#11291E]/75 sm:text-base">
          तुम्ही शोधत असलेले पान हटवले गेले असेल किंवा लिंक चुकली असेल. खालील बटनांवरून हव्या त्या पानावर जा.
        </p>
        <p className="mt-1 text-xs text-[#11291E]/55">
          Page not found. Use the links below to continue.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#0D2B1D] px-5 text-sm font-bold text-[#FAF7F0] transition-colors hover:bg-[#16422D]"
          >
            मुख्य पानावर जा
          </Link>
          <Link
            to="/plans"
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#F4C95D] px-5 text-sm font-bold text-[#0D2B1D] transition-all hover:brightness-105"
          >
            PRO प्लॅन्स
          </Link>
          <Link
            to="/ebook"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-[#D99B26]/70 bg-[#FAF7F0] px-5 text-sm font-bold text-[#0D2B1D] transition-colors hover:bg-[#F3EDE2]"
          >
            ई-बुक (₹99)
          </Link>
        </div>
        <a
          href={whatsappLink(whatsappSupportMessage("mr"))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#16422D] underline decoration-[#D99B26] underline-offset-4 hover:text-[#0D2B1D]"
        >
          <WhatsAppIcon className="size-4 text-[#1B8A4B]" />
          <span>काही अडचण असल्यास WhatsApp वर संदेश पाठवा</span>
        </a>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "GavRan Farm — Desi • Fresh • Healthy" },
      {
        name: "description",
        content: `GavRan Farm: शुद्ध आणि नैसर्गिक गावरान कुक्कुटपालन, ${FARM_ADDRESS.mr}.`,
      },
      { name: "author", content: "GavRan Farm" },
      { name: "theme-color", content: "#0D2B1D" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "default" },
      { name: "apple-mobile-web-app-title", content: "GavRan Farm" },
      { property: "og:title", content: "GavRan Farm — Desi • Fresh • Healthy" },
      {
        property: "og:description",
        content: `Pure & natural desi poultry from ${FARM_ADDRESS.en}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png?v=2" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600;700;800&family=Laila:wght@500;600;700&family=Poppins:wght@700;800&display=swap",
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="mr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => undefined);
  }, []);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
      if (event === "SIGNED_IN" || event === "SIGNED_OUT") {
        const privateQuery = (query: { queryKey: readonly unknown[] }) =>
          ["farm-records", "is-admin", "admin-reviews"].includes(String(query.queryKey[0]));
        void queryClient.cancelQueries({ predicate: privateQuery });
        queryClient.removeQueries({ predicate: privateQuery });
      }
      void router.invalidate();
      if (event !== "SIGNED_OUT") void queryClient.invalidateQueries();
      if (event === "SIGNED_IN" && router.state.location.pathname === "/auth")
        void router.navigate({ to: "/dashboard", replace: true });
    });
    return () => data.subscription.unsubscribe();
  }, [queryClient, router]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <FirebaseAuthProvider>
        <LanguageProvider>
          <PaymentModalProvider>
            <div className="flex min-h-screen flex-col bg-[#FAF7F0]">
              <MobileViewGuard />
              <SiteHeader />
              <main className="flex-1">
                <Outlet />
              </main>
              <SiteFooter />
              <FloatingWhatsApp />
            </div>
          </PaymentModalProvider>
        </LanguageProvider>
      </FirebaseAuthProvider>
    </QueryClientProvider>
  );
}
