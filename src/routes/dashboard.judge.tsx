import { createFileRoute } from "@tanstack/react-router";
import { Scale, FileText, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/judge")({
  component: JudgePage,
});

const disputes = [
  {
    id: "JDG-024",
    title: "Sanction contestée — retard injustifié",
    parties: "Ousmane Diop vs RH",
    status: "instruction",
    score: { employee: 72, company: 58 },
    date: "23 avr. 2026",
  },
  {
    id: "JDG-023",
    title: "Désaccord sur affectation chantier",
    parties: "Cheikh Fall vs Manager BTP",
    status: "mediation",
    score: { employee: 45, company: 65 },
    date: "21 avr. 2026",
  },
  {
    id: "JDG-022",
    title: "Heures supplémentaires non payées",
    parties: "Aminata Ba vs Direction",
    status: "decision",
    score: { employee: 88, company: 32 },
    date: "18 avr. 2026",
  },
];

const statusMap = {
  instruction: { label: "Instruction", cls: "bg-secondary/10 text-secondary" },
  mediation: { label: "Médiation", cls: "bg-primary-glow/10 text-primary-glow" },
  decision: { label: "Décision", cls: "bg-primary/10 text-primary" },
};

function JudgePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Arbitrage</h1>
          <p className="text-muted-foreground mt-1">3 conflits actifs · IA recommandation activée</p>
        </div>
        <Button variant="hero" size="sm">
          <FileText className="w-4 h-4" />
          Nouveau dossier
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {[
          { label: "En cours", value: "3", color: "text-secondary" },
          { label: "Résolus ce mois", value: "8", color: "text-primary" },
          { label: "Délai moyen", value: "4.2 j", color: "text-primary-glow" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)]">
            <Scale className={`w-5 h-5 mb-3 ${s.color}`} />
            <div className="font-display text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {disputes.map((d) => {
          const s = statusMap[d.status as keyof typeof statusMap];
          const empWins = d.score.employee > d.score.company;
          return (
            <div
              key={d.id}
              className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-shadow"
            >
              <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono text-muted-foreground">{d.id}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.cls}`}>
                      {s.label}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg">{d.title}</h3>
                  <p className="text-sm text-muted-foreground">{d.parties} · {d.date}</p>
                </div>
                <Button variant="outline" size="sm">
                  Voir le dossier
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <ScoreBar label="Score employé" value={d.score.employee} highlight={empWins} />
                <ScoreBar label="Score entreprise" value={d.score.company} highlight={!empWins} />
              </div>

              <div className="mt-4 p-3 rounded-lg bg-accent/50 flex items-start gap-2 text-sm">
                <AlertTriangle className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <p>
                  <span className="font-semibold">Recommandation IA : </span>
                  {empWins
                    ? "Position employé majoritairement crédible. Médiation conseillée avant décision."
                    : "Éléments en faveur de l'entreprise. Décision peut être maintenue avec justification écrite."}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScoreBar({ label, value, highlight }: { label: string; value: number; highlight: boolean }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1.5">
        <span className={highlight ? "font-semibold" : "text-muted-foreground"}>{label}</span>
        <span className={`font-display font-bold ${highlight ? "text-primary" : ""}`}>{value}</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full ${highlight ? "bg-[var(--gradient-primary)]" : "bg-muted-foreground/40"}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}
