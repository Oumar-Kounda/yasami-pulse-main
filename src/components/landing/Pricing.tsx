import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "25 000",
    period: "FCFA / mois",
    desc: "Pour les TPE qui démarrent",
    features: [
      "Jusqu'à 15 employés",
      "Module TRACK (présence QR)",
      "Module TASK basique",
      "Rapport mensuel PDF",
      "Support email",
    ],
    cta: "Commencer",
    highlight: false,
  },
  {
    name: "Business",
    price: "75 000",
    period: "FCFA / mois",
    desc: "Le meilleur rapport qualité/prix",
    features: [
      "Jusqu'à 75 employés",
      "Les 4 modules complets",
      "Géolocalisation GPS",
      "Analytics IVE & dashboards",
      "Support prioritaire 24/7",
      "Formation équipe incluse",
    ],
    cta: "Essayer 14 jours",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Sur devis",
    period: "",
    desc: "Pour les structures établies",
    features: [
      "Employés illimités",
      "Multi-sites & multi-entités",
      "API REST dédiée",
      "SLA 99.9% garanti",
      "Account Manager dédié",
      "Personnalisation avancée",
    ],
    cta: "Nous contacter",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-block px-2.5 py-1 rounded-md bg-accent border border-border text-foreground/70 text-xs font-semibold uppercase tracking-wider mb-4">
            Tarifs transparents
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Un prix juste, adapté au marché africain
          </h2>
          <p className="text-muted-foreground text-lg">
            Sans engagement. Annulation possible à tout moment.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-lg p-8 border transition-all duration-300 ${
                p.highlight
                  ? "bg-primary text-primary-foreground border-primary shadow-[var(--shadow-elegant)]"
                  : "bg-card border-border shadow-[var(--shadow-card)] hover:border-primary/40"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded bg-foreground text-background text-[10px] font-bold uppercase tracking-wider">
                  Recommandé
                </div>
              )}
              <h3 className="font-display text-xl font-bold mb-1">{p.name}</h3>
              <p className={`text-sm mb-6 ${p.highlight ? "opacity-90" : "text-muted-foreground"}`}>
                {p.desc}
              </p>
              <div className="mb-8">
                <span className="font-display text-4xl font-bold">{p.price}</span>
                {p.period && (
                  <span className={`text-sm ml-2 ${p.highlight ? "opacity-80" : "text-muted-foreground"}`}>
                    {p.period}
                  </span>
                )}
              </div>
              <Button
                variant={p.highlight ? "secondary" : "default"}
                className="w-full mb-8"
                size="lg"
              >
                {p.cta}
              </Button>
              <ul className="space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        p.highlight ? "text-primary-foreground" : "text-primary"
                      }`}
                    />
                    <span className={p.highlight ? "opacity-95" : ""}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
