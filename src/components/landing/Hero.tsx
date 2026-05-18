import { Link } from "@tanstack/react-router";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-32 overflow-hidden">
      {/* Animated color bleeds */}
      <div className="absolute -top-48 -left-48 w-[600px] h-[600px] bg-primary/15 blur-[140px] rounded-full pointer-events-none animate-blob -z-10" />
      <div className="absolute top-1/4 -right-48 w-[500px] h-[500px] bg-admin-purple/10 blur-[160px] rounded-full pointer-events-none animate-blob-delayed -z-10" />
      <div className="absolute -bottom-48 left-1/3 w-[700px] h-[700px] bg-admin-amber/10 blur-[180px] rounded-full pointer-events-none animate-blob -z-10" />

      <div className="container mx-auto px-6 max-w-5xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          NEW: IA D'ARBITRAGE V2.0
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-extrabold text-foreground tracking-tight mb-6 leading-[1.05]">
          L'intelligence{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow">
            opérationnelle
          </span>{" "}
          des PME africaines.
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Pilotez vos équipes, vos stocks et vos ventes avec une précision
          chirurgicale. La plateforme tout-en-un conçue pour la croissance.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-14">
          <Link
            to="/signup"
            className="group inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-extrabold rounded-xl shadow-[0_0_25px_oklch(0.72_0.17_162/0.4)] hover:shadow-[0_0_45px_oklch(0.72_0.17_162/0.6)] transition-all"
          >
            Démarrer un essai gratuit
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 rounded-xl text-foreground font-semibold hover:bg-white/5 transition-all"
          >
            <Play className="w-4 h-4" />
            Voir la présentation
          </Link>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {[
            { label: "C.A. MOYEN", value: "+24.5%", color: "text-primary" },
            { label: "PRECISION GPS", value: "99.9%", color: "text-admin-cyan" },
            { label: "DEPLOIEMENT", value: "<24H", color: "text-admin-amber" },
            { label: "PME ACTIVES", value: "1.2K", color: "text-admin-purple" },
          ].map((s) => (
            <div
              key={s.label}
              className="px-5 py-3 bg-card/60 border border-white/10 rounded-xl backdrop-blur-xl"
            >
              <p className="text-[10px] text-muted-foreground font-mono">
                {s.label}
              </p>
              <p className={`text-xl font-bold font-mono ${s.color}`}>
                {s.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
