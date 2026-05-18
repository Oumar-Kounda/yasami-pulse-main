import { createFileRoute } from "@tanstack/react-router";
import { FileText, Download, BarChart3, Users, Scale, BrainCircuit } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/reports")({
  component: ReportsPage,
});

const reports = [
  { title: "Synthèse présence — Avril 2026", desc: "Taux de présence, retards et absences par site.", icon: Users, period: "Mensuel", date: "24 avr." },
  { title: "Performance tâches — Avril 2026", desc: "Tâches livrées, en retard, top contributeurs.", icon: BarChart3, period: "Mensuel", date: "24 avr." },
  { title: "Bilan conflits — Q1 2026", desc: "Dossiers traités, durée moyenne, recommandations IA.", icon: Scale, period: "Trimestriel", date: "10 avr." },
  { title: "IVE par secteur — Q1 2026", desc: "Indice Valeur Employé, classement et alertes.", icon: BrainCircuit, period: "Trimestriel", date: "10 avr." },
  { title: "Bilan RH annuel 2025", desc: "Synthèse complète et ROI plateforme.", icon: FileText, period: "Annuel", date: "5 jan." },
];

function ReportsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold">Rapports</h1>
        <p className="text-muted-foreground mt-1">
          Rapports automatiques générés par YASAMI · PDF, Excel, JSON
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {reports.map((r) => (
          <div
            key={r.title}
            className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)] flex gap-4 hover:border-primary/40 transition-colors"
          >
            <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-primary/15 to-secondary/15 flex items-center justify-center text-primary shrink-0">
              <r.icon className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-semibold leading-snug">{r.title}</h3>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-accent text-muted-foreground shrink-0">
                  {r.period}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{r.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Généré le {r.date}</span>
                <Button variant="outline" size="sm">
                  <Download className="w-3.5 h-3.5" />
                  PDF
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
