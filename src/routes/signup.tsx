import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowLeft, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { z } from "zod";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Créer votre entreprise — YASAMI CORE+" },
      { name: "description", content: "Inscrivez votre PME et démarrez en 3 minutes." },
    ],
  }),
  component: SignupPage,
});

const steps = [
  { n: 1, label: "Identité" },
  { n: 2, label: "Société" },
  { n: 3, label: "Sécurité" },
  { n: 4, label: "Activation" },
];

// ─── Validation schemas ──────────────────────────────────────────────
const step1Schema = z.object({
  firstName: z.string().trim().min(2, "Prénom trop court").max(50),
  lastName: z.string().trim().min(2, "Nom trop court").max(50),
  email: z.string().trim().email("Email invalide").max(255),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ]{8,20}$/, "Numéro de téléphone invalide"),
});

const step2Schema = z.object({
  company: z.string().trim().min(2, "Raison sociale requise").max(120),
  sector: z.string().trim().min(2, "Secteur requis").max(80),
  size: z.string().trim().min(1, "Effectif requis").max(40),
  country: z.string().trim().min(2, "Pays requis").max(60),
  city: z.string().trim().min(2, "Ville requise").max(60),
});

const step3Schema = z
  .object({
    password: z
      .string()
      .min(8, "Min. 8 caractères")
      .regex(/[A-Z]/, "Au moins une majuscule")
      .regex(/[0-9]/, "Au moins un chiffre")
      .regex(/[^A-Za-z0-9]/, "Au moins un symbole"),
    confirm: z.string(),
    terms: z.literal(true, { errorMap: () => ({ message: "Vous devez accepter" }) }),
  })
  .refine((d) => d.password === d.confirm, {
    path: ["confirm"],
    message: "Les mots de passe ne correspondent pas",
  });

type FormState = {
  firstName: string; lastName: string; email: string; phone: string;
  company: string; sector: string; size: string; country: string; city: string;
  password: string; confirm: string; terms: boolean;
};

const initial: FormState = {
  firstName: "", lastName: "", email: "", phone: "",
  company: "", sector: "", size: "", country: "", city: "",
  password: "", confirm: "", terms: false,
};

function SignupPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k as string]) setErrors((e) => ({ ...e, [k as string]: "" }));
  };

  const validate = (n: number) => {
    const schema = n === 1 ? step1Schema : n === 2 ? step2Schema : step3Schema;
    const res = schema.safeParse(form);
    if (res.success) { setErrors({}); return true; }
    const errs: Record<string, string> = {};
    res.error.issues.forEach((i) => { if (i.path[0]) errs[String(i.path[0])] = i.message; });
    setErrors(errs);
    return false;
  };

  const [serverError, setServerError] = useState<string | null>(null);

  const next = async (e: FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      if (!validate(step)) return;
      if (step === 3) {
        setLoading(true);
        setServerError(null);
        try {
          await signUp({
            email: form.email,
            password: form.password,
            first_name: form.firstName,
            last_name: form.lastName,
            phone: form.phone,
          });
          setStep(4);
        } catch (err) {
          setServerError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
          return;
        } finally {
          setLoading(false);
        }
        return;
      }
      setStep(step + 1);
      return;
    }
    setLoading(true);
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-primary/15 blur-[140px] rounded-full animate-blob pointer-events-none" />
      <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-admin-amber/10 blur-[160px] rounded-full animate-blob-delayed pointer-events-none" />

      <header className="relative z-10 h-20 border-b border-white/10 bg-black/40 backdrop-blur-2xl flex items-center px-6">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_20px_oklch(0.72_0.17_162/0.4)]">
            <span className="w-4 h-4 bg-background rotate-45" />
          </span>
          <span className="text-xl font-extrabold tracking-tighter text-foreground">
            YASAMI <span className="text-primary">CORE+</span>
          </span>
        </Link>
        <Link to="/login" className="ml-auto text-xs font-mono uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
          Déjà inscrit ? <span className="text-primary font-semibold">Connexion</span>
        </Link>
      </header>

      <main className="relative z-10 flex-1 container mx-auto px-6 py-12 max-w-2xl">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-admin-cyan/20 rounded-2xl blur opacity-60" />
          <div className="relative bg-black/60 backdrop-blur-3xl border border-white/10 rounded-2xl p-8 md:p-10 shadow-2xl">
            {/* Stepper */}
            <div className="flex items-center justify-between mb-12 relative">
              <div className="absolute top-5 left-0 w-full h-px bg-white/10 -z-0" />
              <div
                className="absolute top-5 left-0 h-px bg-primary -z-0 transition-all duration-500 shadow-[0_0_8px_oklch(0.72_0.17_162/0.6)]"
                style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
              />
              {steps.map((s) => {
                const done = step > s.n;
                const active = step === s.n;
                return (
                  <div key={s.n} className="flex flex-col items-center gap-2 relative z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                        done
                          ? "bg-primary text-primary-foreground shadow-[0_0_15px_oklch(0.72_0.17_162/0.4)]"
                          : active
                          ? "bg-primary text-primary-foreground ring-4 ring-primary/20 shadow-[0_0_15px_oklch(0.72_0.17_162/0.4)]"
                          : "bg-white/5 border border-white/10 text-muted-foreground"
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-5 h-5" /> : s.n}
                    </div>
                    <span className={`text-[10px] font-mono uppercase tracking-widest ${active || done ? "text-primary" : "text-muted-foreground/60"}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <form onSubmit={next} noValidate>
              {step === 1 && (
                <>
                  <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Commençons par vous</h1>
                  <p className="text-sm text-muted-foreground mb-8">Créez votre compte administrateur YASAMI.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Prénom" placeholder="Aïcha" value={form.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} />
                    <Field label="Nom" placeholder="Diop" value={form.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} />
                    <Field label="Email Professionnel" placeholder="vous@entreprise.com" type="email" wide value={form.email} onChange={(v) => set("email", v)} error={errors.email} />
                    <Field label="Téléphone (WhatsApp)" placeholder="+221 77 000 00 00" type="tel" wide value={form.phone} onChange={(v) => set("phone", v)} error={errors.phone} />
                  </div>
                </>
              )}

              {step === 2 && (
                <>
                  <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Votre entreprise</h1>
                  <p className="text-sm text-muted-foreground mb-8">Cette base de données sera isolée — multi-tenant strict.</p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Raison Sociale" placeholder="Sahel Sécurité SARL" wide value={form.company} onChange={(v) => set("company", v)} error={errors.company} />
                    <Field label="Secteur" placeholder="Sécurité privée" value={form.sector} onChange={(v) => set("sector", v)} error={errors.sector} />
                    <Field label="Effectif" placeholder="25 employés" value={form.size} onChange={(v) => set("size", v)} error={errors.size} />
                    <Field label="Pays" placeholder="Sénégal" value={form.country} onChange={(v) => set("country", v)} error={errors.country} />
                    <Field label="Ville" placeholder="Dakar" value={form.city} onChange={(v) => set("city", v)} error={errors.city} />
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Sécurisez votre accès</h1>
                  <p className="text-sm text-muted-foreground mb-8">Vous serez l'administrateur principal de cet espace.</p>
                  <div className="space-y-4">
                    <Field label="Mot de passe" placeholder="Min. 8 car. + maj + chiffre + symbole" type="password" wide value={form.password} onChange={(v) => set("password", v)} error={errors.password} />
                    <Field label="Confirmer le mot de passe" placeholder="Retapez le mot de passe" type="password" wide value={form.confirm} onChange={(v) => set("confirm", v)} error={errors.confirm} />
                    <label className={`flex items-start gap-3 p-3 rounded-lg bg-white/5 border text-sm ${errors.terms ? "border-destructive/60" : "border-white/10"}`}>
                      <input type="checkbox" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} className="mt-0.5 accent-primary" />
                      <span className="text-muted-foreground">
                        J'accepte les <a href="#" className="text-primary hover:underline">conditions d'utilisation</a> et la <a href="#" className="text-primary hover:underline">politique de confidentialité</a>.
                      </span>
                    </label>
                    {errors.terms && <FieldError msg={errors.terms} />}
                  </div>
                </>
              )}

              {step === 4 && (
                <div className="text-center py-6">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/30 mx-auto flex items-center justify-center mb-6 shadow-[0_0_30px_oklch(0.72_0.17_162/0.3)]">
                    <CheckCircle2 className="w-10 h-10 text-primary" />
                  </div>
                  <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Système initialisé</h1>
                  <p className="text-sm text-muted-foreground mb-8 max-w-md mx-auto">
                    Bienvenue <strong className="text-primary">{form.firstName || "Admin"}</strong>. Votre espace{" "}
                    <strong className="text-primary font-mono">{(form.company || "YASAMI_DEMO").toUpperCase().replace(/\s+/g, "_").slice(0, 18)}</strong> est prêt.
                  </p>
                  <ul className="text-sm text-left max-w-sm mx-auto space-y-3">
                    {["Tenant isolé créé", "Compte super-admin configuré", "Plan Starter activé (14 jours)"].map((t) => (
                      <li key={t} className="flex items-center gap-3 px-3 py-2 bg-white/5 border border-white/10 rounded-lg">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                        <span className="font-mono text-xs uppercase tracking-wider text-foreground">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {serverError && (
                <div className="mt-6 p-3 rounded-lg bg-destructive/10 border border-destructive/40 flex items-start gap-2 text-sm text-destructive">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/10">
                {step > 1 && step < 4 ? (
                  <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="inline-flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                    <ArrowLeft className="w-4 h-4" /> Retour
                  </button>
                ) : <span />}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-extrabold rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_20px_oklch(0.72_0.17_162/0.3)] hover:shadow-[0_0_35px_oklch(0.72_0.17_162/0.5)] active:scale-95 disabled:opacity-60"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                  {step === 4
                    ? (loading ? "Redirection..." : "Accéder au Dashboard")
                    : step === 3
                    ? (loading ? "Création..." : "Créer mon espace")
                    : "Étape Suivante"}
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className="flex items-center gap-1.5 text-xs text-destructive font-mono mt-1">
      <AlertCircle className="w-3 h-3" /> {msg}
    </p>
  );
}

function Field({
  label, placeholder, type = "text", wide, value, onChange, error,
}: {
  label: string; placeholder?: string; type?: string; wide?: boolean;
  value: string; onChange: (v: string) => void; error?: string;
}) {
  return (
    <div className={`space-y-2 ${wide ? "sm:col-span-2" : ""}`}>
      <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 transition-all placeholder:text-muted-foreground/40 ${
          error
            ? "border-destructive/60 focus:border-destructive focus:ring-destructive/40"
            : "border-white/10 focus:border-primary focus:ring-primary/50"
        }`}
      />
      {error && <FieldError msg={error} />}
    </div>
  );
}
