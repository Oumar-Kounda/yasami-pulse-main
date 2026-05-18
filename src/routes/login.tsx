import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Connexion — YASAMI CORE+" },
      { name: "description", content: "Accédez à votre tableau de bord YASAMI CORE+." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signIn({ email, password });
      navigate({ to: "/dashboard" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Email ou mot de passe invalide.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center p-6 bg-background">
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-primary/15 blur-[140px] rounded-full animate-blob" />
      <div className="absolute -bottom-48 -right-48 w-[600px] h-[600px] bg-admin-purple/15 blur-[140px] rounded-full animate-blob-delayed" />

      <div className="relative w-full max-w-md">
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-admin-cyan/30 rounded-2xl blur opacity-60 group-hover:opacity-100 transition duration-1000" />
          <div className="relative bg-black/60 backdrop-blur-3xl border border-white/10 rounded-2xl p-8 shadow-2xl">
            <Link to="/" className="flex items-center gap-2 mb-8 justify-center">
              <span className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_20px_oklch(0.72_0.17_162/0.4)]">
                <span className="w-4 h-4 bg-background rotate-45" />
              </span>
              <span className="text-xl font-extrabold tracking-tighter text-foreground">
                YASAMI <span className="text-primary">CORE+</span>
              </span>
            </Link>

            <h1 className="text-2xl font-bold text-foreground mb-2 tracking-tight">Connexion</h1>
            <p className="text-sm text-muted-foreground mb-8">
              Accédez à votre espace administrateur sécurisé.
            </p>

            <form onSubmit={onSubmit} className="space-y-5" noValidate>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  Email Professionnel
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@entreprise.com"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/40"
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                    Mot de passe
                  </label>
                  <a href="#" className="text-[10px] text-primary hover:underline font-mono uppercase">
                    Oublié ?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPwd ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-4 pr-10 py-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-muted-foreground/40"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label="Afficher"
                  >
                    {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/40 flex items-start gap-2 text-sm text-destructive">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-primary-foreground font-extrabold rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_20px_oklch(0.72_0.17_162/0.3)] hover:shadow-[0_0_35px_oklch(0.72_0.17_162/0.5)] active:scale-95 inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? "Connexion..." : "Accéder au Dashboard"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center">
              <Link to="/signup" className="text-xs text-muted-foreground hover:text-primary transition-colors">
                Pas de compte ? <span className="text-primary font-semibold">Créer une PME</span>
              </Link>
              <span className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-wider">
                SECURE NODE 01
              </span>
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] font-mono text-muted-foreground/60 uppercase tracking-widest mt-6">
          © 2026 YASAMI CORE+ · v2.4.0-STABLE
        </p>
      </div>
    </div>
  );
}
