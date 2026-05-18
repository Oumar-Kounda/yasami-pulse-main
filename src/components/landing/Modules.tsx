import { QrCode, ClipboardList, Scale, BrainCircuit } from "lucide-react";

const modules = [
  {
    icon: QrCode,
    name: "TRACK",
    title: "Suivi intelligent",
    desc: "Pointage par QR Code, géolocalisation optionnelle, tableaux de service et alertes automatiques d'absentéisme.",
    color: "bg-primary",
  },
  {
    icon: ClipboardList,
    name: "TASK",
    title: "Gestion des tâches",
    desc: "Création sectorisée, vue Kanban et calendrier, suivi de progression en temps réel avec preuves photo.",
    color: "bg-primary",
  },
  {
    icon: Scale,
    name: "JUDGE",
    title: "Arbitrage des conflits",
    desc: "Système de preuves scoré, médiation guidée et recommandations IA basées sur l'historique.",
    color: "bg-primary",
  },
  {
    icon: BrainCircuit,
    name: "BRAIN",
    title: "Analytics & IA",
    desc: "Indice de Valeur Employé (IVE), détection des risques, dashboards et rapports automatisés.",
    color: "bg-primary",
  },
];

export function Modules() {
  return (
    <section id="modules" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-2.5 py-1 rounded-md bg-accent border border-border text-foreground/70 text-xs font-semibold uppercase tracking-wider mb-4">
            4 modules · 1 plateforme
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Tout ce dont votre PME a besoin
          </h2>
          <p className="text-muted-foreground text-lg">
            Quatre modules complémentaires conçus pour résoudre les vrais problèmes RH du
            terrain africain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((m, i) => (
            <div
              key={m.name}
              className="group relative p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-[var(--shadow-card)] transition-all duration-300"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div
                className={`w-10 h-10 rounded-md ${m.color} flex items-center justify-center mb-5`}
              >
                <m.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="text-xs font-bold text-primary tracking-wider mb-1">
                {m.name}
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{m.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
