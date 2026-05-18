import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  component: Overview,
});

const kpis = [
  { label: "Employés actifs", value: "127", change: "+8%", up: true, icon: Users, color: "text-primary" },
  { label: "Taux de présence", value: "94.2%", change: "+2.1%", up: true, icon: CheckCircle2, color: "text-secondary" },
  { label: "Tâches en cours", value: "43", change: "-12%", up: false, icon: TrendingUp, color: "text-primary-glow" },
  { label: "Conflits ouverts", value: "3", change: "-2", up: false, icon: AlertTriangle, color: "text-destructive" },
];

const recentActivity = [
  { who: "Mamadou Sow", what: "a pointé l'arrivée", when: "il y a 2 min", type: "track" },
  { who: "Aminata Ba", what: "a complété la tâche « Inspection chantier »", when: "il y a 12 min", type: "task" },
  { who: "Ousmane Diop", what: "a déposé une plainte (sanction contestée)", when: "il y a 1h", type: "judge" },
  { who: "Fatou Ndiaye", what: "IVE mis à jour : 87 (+3)", when: "il y a 2h", type: "brain" },
  { who: "Ibrahim Touré", what: "5e retard ce mois — alerte déclenchée", when: "il y a 3h", type: "alert" },
];

const topEmployees = [
  { name: "Aïcha Diop", role: "Sécurité", ive: 92 },
  { name: "Cheikh Fall", role: "BTP", ive: 89 },
  { name: "Marième Sy", role: "Administration", ive: 87 },
  { name: "Mamadou Sow", role: "Sécurité", ive: 84 },
  { name: "Fatou Ndiaye", role: "Logistique", ive: 82 },
];

function Overview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Bonjour, Aïcha 👋</h1>
        <p className="text-muted-foreground mt-1">
          Voici l'état de votre entreprise aujourd'hui, 24 avril 2026.
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)]"
          >
            <div className="flex items-start justify-between mb-3">
              <span className={`w-9 h-9 rounded-lg bg-accent flex items-center justify-center ${k.color}`}>
                <k.icon className="w-4 h-4" />
              </span>
              <span
                className={`flex items-center gap-0.5 text-xs font-semibold ${
                  k.up ? "text-secondary" : "text-destructive"
                }`}
              >
                {k.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {k.change}
              </span>
            </div>
            <div className="font-display text-2xl font-bold">{k.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart placeholder */}
        <div className="lg:col-span-2 bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="font-display font-bold text-lg">Présence sur 30 jours</h2>
              <p className="text-sm text-muted-foreground">Taux quotidien moyen : 94.2%</p>
            </div>
          </div>
          <div className="h-56 flex items-end gap-1">
            {Array.from({ length: 30 }).map((_, i) => {
              const h = 40 + Math.sin(i / 3) * 25 + Math.random() * 25;
              return (
                <div
                  key={i}
                  className="flex-1 bg-gradient-to-t from-primary to-primary-glow rounded-t opacity-80 hover:opacity-100 transition-opacity"
                  style={{ height: `${h}%` }}
                  title={`Jour ${i + 1}`}
                />
              );
            })}
          </div>
        </div>

        {/* Top employees */}
        <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
          <h2 className="font-display font-bold text-lg mb-1">Top performers</h2>
          <p className="text-sm text-muted-foreground mb-5">Classement IVE ce mois</p>
          <ul className="space-y-3">
            {topEmployees.map((e, i) => (
              <li key={e.name} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-muted-foreground">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{e.name}</div>
                  <div className="text-xs text-muted-foreground">{e.role}</div>
                </div>
                <div className="font-display font-bold text-primary">{e.ive}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Activity */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
        <h2 className="font-display font-bold text-lg mb-5">Activité récente</h2>
        <ul className="space-y-4">
          {recentActivity.map((a, i) => (
            <li key={i} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                {a.who.split(" ").map((n) => n[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-semibold">{a.who}</span>{" "}
                  <span className="text-muted-foreground">{a.what}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{a.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
