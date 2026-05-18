import { createFileRoute } from "@tanstack/react-router";
import { Download, TrendingUp, ShoppingCart, Receipt, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/sales")({
  component: SalesPage,
});

const kpis = [
  { label: "CA du mois", value: "15 000 €", trend: "+18%", icon: Wallet, color: "text-primary" },
  { label: "Commandes", value: "84", trend: "+12", icon: ShoppingCart, color: "text-secondary" },
  { label: "Panier moyen", value: "178 €", trend: "+5%", icon: Receipt, color: "text-primary-glow" },
  { label: "Taux conversion", value: "4.8%", trend: "+0.6 pt", icon: TrendingUp, color: "text-primary" },
];

const sales = [
  { ref: "INV-2604-001", client: "Sahel Sécurité", amount: "1 250 €", status: "Payée", date: "24 avr." },
  { ref: "INV-2604-002", client: "Mairie de Dakar", amount: "3 800 €", status: "En attente", date: "23 avr." },
  { ref: "INV-2604-003", client: "BTP Cameroun", amount: "950 €", status: "Payée", date: "22 avr." },
  { ref: "INV-2604-004", client: "Atlantique Conseil", amount: "2 400 €", status: "Payée", date: "21 avr." },
  { ref: "INV-2604-005", client: "Niger Trading", amount: "650 €", status: "Retard", date: "18 avr." },
];

const statusCls: Record<string, string> = {
  "Payée": "bg-primary/10 text-primary",
  "En attente": "bg-secondary/10 text-secondary",
  "Retard": "bg-destructive/10 text-destructive",
};

function SalesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Ventes</h1>
          <p className="text-muted-foreground mt-1">Avril 2026 · objectif mensuel 18 000 €</p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4" />
          Exporter
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)]">
            <div className="flex items-start justify-between mb-3">
              <span className={`w-9 h-9 rounded-lg bg-accent flex items-center justify-center ${k.color}`}>
                <k.icon className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-secondary">{k.trend}</span>
            </div>
            <div className="font-display text-2xl font-bold">{k.value}</div>
            <div className="text-xs text-muted-foreground mt-1">{k.label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
        <div className="mb-6">
          <h2 className="font-display font-bold text-lg">Ventes 30 derniers jours</h2>
          <p className="text-sm text-muted-foreground">Cumul : 15 000 € · 84 commandes</p>
        </div>
        <div className="h-56 flex items-end gap-1.5">
          {Array.from({ length: 30 }).map((_, i) => {
            const h = 30 + Math.sin(i / 4) * 25 + Math.random() * 35;
            return (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-secondary to-primary-glow rounded-t opacity-85 hover:opacity-100 transition-opacity"
                style={{ height: `${h}%` }}
              />
            );
          })}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h2 className="font-display font-bold">Factures récentes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent/50 text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Référence</th>
                <th className="text-left px-6 py-3 font-medium">Client</th>
                <th className="text-left px-6 py-3 font-medium">Montant</th>
                <th className="text-left px-6 py-3 font-medium">Date</th>
                <th className="text-left px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {sales.map((s) => (
                <tr key={s.ref} className="border-t border-border hover:bg-accent/30">
                  <td className="px-6 py-4 font-mono text-xs">{s.ref}</td>
                  <td className="px-6 py-4 font-medium">{s.client}</td>
                  <td className="px-6 py-4 font-semibold">{s.amount}</td>
                  <td className="px-6 py-4 text-muted-foreground">{s.date}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${statusCls[s.status]}`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
