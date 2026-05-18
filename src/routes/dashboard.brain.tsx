import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, TrendingDown, Star, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/dashboard/brain")({
  component: BrainPage,
});

const sectors = [
  { name: "Sécurité", ive: 84, count: 32 },
  { name: "BTP", ive: 79, count: 45 },
  { name: "Administration", ive: 86, count: 18 },
  { name: "Logistique", ive: 76, count: 22 },
];

const top = [
  { name: "Aïcha Diop", role: "Sécurité", ive: 92, trend: 5 },
  { name: "Cheikh Fall", role: "BTP", ive: 89, trend: 3 },
  { name: "Marième Sy", role: "Admin", ive: 87, trend: 2 },
];

const risk = [
  { name: "Ibrahim Touré", role: "Sécurité", ive: 42, reason: "5 retards ce mois" },
  { name: "Modou Kane", role: "BTP", ive: 48, reason: "IVE < 50% depuis 2 mois" },
  { name: "Bineta Sow", role: "Logistique", ive: 49, reason: "Productivité -32%" },
];

function BrainPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Analytics & IVE</h1>
        <p className="text-muted-foreground mt-1">Indice Valeur Employé · 24 avril 2026</p>
      </div>

      {/* Global IVE */}
      <div className="bg-[var(--gradient-hero)] text-primary-foreground rounded-2xl p-8 shadow-[var(--shadow-elegant)]">
        <div className="grid md:grid-cols-3 gap-6 items-center">
          <div>
            <div className="text-sm opacity-80 uppercase tracking-wider">IVE moyen entreprise</div>
            <div className="font-display text-6xl font-bold mt-2">81</div>
            <div className="flex items-center gap-1 mt-2 text-sm opacity-90">
              <TrendingUp className="w-4 h-4" />
              +4 points vs mois dernier
            </div>
          </div>
          <div className="md:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { l: "Productivité", v: "84%" },
              { l: "Discipline", v: "91%" },
              { l: "Fiabilité", v: "78%" },
              { l: "Impact", v: "72%" },
            ].map((m) => (
              <div key={m.l} className="bg-primary-foreground/10 backdrop-blur rounded-lg p-4">
                <div className="font-display text-2xl font-bold">{m.v}</div>
                <div className="text-xs opacity-80">{m.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sectors */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
        <h2 className="font-display font-bold text-lg mb-1">IVE par secteur</h2>
        <p className="text-sm text-muted-foreground mb-6">Performance comparée des départements</p>
        <div className="space-y-4">
          {sectors.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium">
                  {s.name} <span className="text-muted-foreground text-xs">({s.count} employés)</span>
                </span>
                <span className="font-display font-bold">{s.ive}</span>
              </div>
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-[var(--gradient-primary)] rounded-full transition-all"
                  style={{ width: `${s.ive}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top vs Risk */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 mb-5">
            <Star className="w-5 h-5 text-secondary fill-secondary" />
            <h2 className="font-display font-bold text-lg">Top performers</h2>
          </div>
          <ul className="space-y-3">
            {top.map((e, i) => (
              <li key={e.name} className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/40">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-bold flex items-center justify-center text-sm">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{e.name}</div>
                  <div className="text-xs text-muted-foreground">{e.role}</div>
                </div>
                <div className="text-right">
                  <div className="font-display font-bold text-primary">{e.ive}</div>
                  <div className="text-xs text-secondary flex items-center gap-0.5 justify-end">
                    <TrendingUp className="w-3 h-3" />+{e.trend}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2 mb-5">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <h2 className="font-display font-bold text-lg">Employés à risque</h2>
          </div>
          <ul className="space-y-3">
            {risk.map((e) => (
              <li key={e.name} className="p-3 rounded-lg border border-destructive/20 bg-destructive/5">
                <div className="flex items-center justify-between mb-1">
                  <div>
                    <div className="font-medium">{e.name}</div>
                    <div className="text-xs text-muted-foreground">{e.role}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display font-bold text-destructive">{e.ive}</div>
                    <div className="text-xs text-destructive flex items-center gap-0.5 justify-end">
                      <TrendingDown className="w-3 h-3" />
                      Baisse
                    </div>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">⚠️ {e.reason}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
