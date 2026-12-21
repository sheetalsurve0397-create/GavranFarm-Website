import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useT } from "@/lib/i18n";
import { EntryShell } from "@/components/agri/EntryShell";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "फार्म लॉगिन | GavRan Farm Login" },
      { name: "description", content: "GavRan Farm डॅशबोर्डसाठी लॉगिन करा." },
      { property: "og:title", content: "GavRan Farm — Farm Login" },
      { property: "og:description", content: "Log in to the GavRan Farm dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const t = useT();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const go = () => navigate({ to: "/dashboard", replace: true });
    void supabase.auth.getSession().then(({ data }) => data.session && go());
  }, [navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    if (mode === "in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setMsg(t({ mr: "ईमेल किंवा पासवर्ड चुकीचा आहे.", en: "Wrong email or password." }));
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      setMsg(
        error
          ? error.message
          : t({
              mr: "ईमेल तपासा आणि खाते पुष्टी करा.",
              en: "Check your email to confirm your account.",
            }),
      );
    }
    setBusy(false);
  };

  const google = async () => {
    const r = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: `${window.location.origin}/auth`,
    });
    if (r.error) setMsg(t({ mr: "Google लॉगिन झाले नाही.", en: "Google sign-in failed." }));
  };

  return (
    <EntryShell title={t({ mr: "फार्म लॉगिन", en: "Farm Login" })}>
      <Button type="button" variant="farm" size="xl" className="mt-6 w-full" onClick={google}>
        {t({ mr: "Google ने पुढे जा", en: "Continue with Google" })}
      </Button>
      <form onSubmit={onSubmit} className="mt-6 space-y-4 text-left">
        <div className="space-y-1.5">
          <Label htmlFor="em">Email</Label>
          <Input
            id="em"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pw">{t({ mr: "पासवर्ड", en: "Password" })}</Label>
          <Input
            id="pw"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        {msg && <p className="text-sm font-semibold text-primary">{msg}</p>}
        <Button type="submit" variant="farm" size="xl" className="w-full" disabled={busy}>
          {mode === "in"
            ? t({ mr: "लॉगिन", en: "Log in" })
            : t({ mr: "खाते तयार करा", en: "Create account" })}
        </Button>
      </form>
      <Button
        type="button"
        variant="link"
        className="mt-3 px-0"
        onClick={() => setMode(mode === "in" ? "up" : "in")}
      >
        {mode === "in"
          ? t({ mr: "नवीन खाते तयार करा", en: "Create a new account" })
          : t({ mr: "आधीच खाते आहे? लॉगिन करा", en: "Already have an account? Log in" })}
      </Button>
    </EntryShell>
  );
}
