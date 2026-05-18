import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  FileText,
  Settings,
  LogOut,
  Crown,
  TrendingUp,
  DollarSign,
  Activity,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/super-admin")({
  head: () => ({
    meta: [
      { title: "Super Admin — YASAMI CORE+" },
      { name: "description", content: "Vue globale de toutes les entreprises clientes." },
    ],
  }),
  component: SuperAdmin,
});

const kpis = [
  { label: "Entreprises actives", value: "47", trend: "+5 ce mois", icon: Building2, color: "text-primary" },
  { label: "Utilisateurs totaux", value: "1 284", trend: "+128", icon: Users, color: "text-primary-glow" },
  { label: "Revenus mensuels", value: "8 450 €", trend: "+12%", icon: DollarSign, color: "text-secondary" },
  { label: "Taux d'activation", value: "92%", trend: "+3 pts", icon: Activity, color: "text-primary" },
];

const companies = [
  { name: "YASAMI Demo", plan: "Business", users: 28, mrr: "199 €", status: "Actif", city: "Dakar" },
  { name: "Sahel Sécurité", plan: "Enterprise", users: 142, mrr: "499 €", status: "Actif", city: "Abidjan" },
  { name: "BTP Cameroun SARL", plan: "Business", users: 67, mrr: "199 €", status: "Actif", city: "Douala" },
  { name: "Mali Logistics", plan: "Starter", users: 12, mrr: "49 €", status: "Essai", city: "Bamako" },
  { name: "Atlantique Conseil", plan: "Business", users: 35, mrr: "199 €", status: "Actif", city: "Dakar" },
  { name: "Niger Trading", plan: "Starter", users: 8, mrr: "49 €", status: "Suspendu", city: "Niamey" },
];

const statusCls: Record<string, string> = {
  Actif: "bg-primary/10 text-primary",
  Essai: "bg-secondary/10 text-secondary",
  Suspendu: "bg-destructive/10 text-destructive",
};

const planCls: Record<string, string> = {
  Starter: "bg-muted text-muted-foreground",
  Business: "bg-primary/10 text-primary",
  Enterprise: "bg-gradient-to-r from-primary to-secondary text-primary-foreground",
};

const nav = [
  { label: "Vue globale", icon: LayoutDashboard, active: true },
  { label: "Entreprises", icon: Building2 },
  { label: "Utilisateurs", icon: Users },
  { label: "Abonnements", icon: CreditCard },
  { label: "Rapports", icon: FileText },
  { label: "Paramètres", icon: Settings },
];

function SuperAdmin() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-accent/30 flex">
      <aside className="w-64 bg-card border-r border-border flex flex-col">
        <div className="h-16 px-6 border-b border-border flex items-center gap-2 font-display font-bold">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-primary-foreground">
            <Crown className="w-4 h-4" />
          </span>
          YASAMI <span className="text-secondary">SUPER</span>
        </div>
        <nav className="p-4 space-y-1 flex-1">
          {nav.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                item.active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3 p-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-secondary to-primary flex items-center justify-center text-primary-foreground font-bold text-sm">
              TO
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">Toi · Super Admin</div>
              <div className="text-xs text-muted-foreground">Niveau plateforme</div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => navigate({ to: "/" })}>
            <LogOut className="w-4 h-4" />
            Déconnexion
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between">
          <div>
            <h1 className="font-display font-bold text-lg">Vue globale plateforme</h1>
            <p className="text-xs text-muted-foreground">Toutes les entreprises clientes YASAMI</p>
          </div>
          <Link to="/dashboard">
            <Button variant="outline" size="sm">
              Mode entreprise
            </Button>
          </Link>
        </header>

        <main className="p-6 lg:p-8 space-y-8">
          {/* KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((k) => (
              <div key={k.label} className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)]">
                <div className="flex items-start justify-between mb-3">
                  <span className={`w-9 h-9 rounded-lg bg-accent flex items-center justify-center ${k.color}`}>
                    <k.icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-secondary flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" />
                    {k.trend}
                  </span>
                </div>
                <div className="font-display text-2xl font-bold">{k.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{k.label}</div>
              </div>
            ))}
          </div>

          {/* Revenue chart + Plan breakdown */}
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
              <div className="mb-6">
                <h2 className="font-display font-bold text-lg">Revenus mensuels (12 mois)</h2>
                <p className="text-sm text-muted-foreground">MRR consolidé toutes entreprises</p>
              </div>
              <div className="h-56 flex items-end gap-2">
                {[3.2, 3.8, 4.1, 4.5, 4.9, 5.4, 5.9, 6.3, 6.8, 7.4, 7.9, 8.45].map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full bg-gradient-to-t from-primary to-secondary rounded-t hover:opacity-80 transition-opacity"
                      style={{ height: `${(v / 9) * 100}%` }}
                      title={`${v}k€`}
                    />
                    <span className="text-[10px] text-muted-foreground">{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
              <h2 className="font-display font-bold text-lg mb-1">Répartition plans</h2>
              <p className="text-sm text-muted-foreground mb-5">47 entreprises actives</p>
              <ul className="space-y-4">
                {[
                  { plan: "Enterprise", count: 8, pct: 17, color: "bg-secondary" },
                  { plan: "Business", count: 24, pct: 51, color: "bg-primary" },
                  { plan: "Starter", count: 15, pct: 32, color: "bg-primary-glow" },
                ].map((p) => (
                  <li key={p.plan}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{p.plan}</span>
                      <span className="text-muted-foreground">{p.count} · {p.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div className={`h-full ${p.color} rounded-full`} style={{ width: `${p.pct}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Companies table */}
          <div className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex justify-between items-center">
              <div>
                <h2 className="font-display font-bold">Entreprises récentes</h2>
                <p className="text-xs text-muted-foreground">6 dernières inscrites · gérées par vos équipes</p>
              </div>
              <Button variant="outline" size="sm">Voir tout</Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-accent/50 text-muted-foreground text-xs uppercase">
                  <tr>
                    <th className="text-left px-6 py-3 font-medium">Entreprise</th>
                    <th className="text-left px-6 py-3 font-medium">Plan</th>
                    <th className="text-left px-6 py-3 font-medium">Utilisateurs</th>
                    <th className="text-left px-6 py-3 font-medium">MRR</th>
                    <th className="text-left px-6 py-3 font-medium">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {companies.map((c) => (
                    <tr key={c.name} className="border-t border-border hover:bg-accent/30">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-xs font-bold">
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-medium">{c.name}</div>
                            <div className="text-xs text-muted-foreground">{c.city}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block text-[10px] font-bold uppercase px-2 py-1 rounded ${planCls[c.plan]}`}>
                          {c.plan}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-mono">{c.users}</td>
                      <td className="px-6 py-4 font-medium">{c.mrr}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusCls[c.status]}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
