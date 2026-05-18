import { Check, TrendingUp, Users, FileBarChart2, Smartphone, Lock } from "lucide-react";

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32 bg-accent/60 border-y border-border">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: IVE Card */}
          <div className="relative">
            <div className="relative bg-card rounded-lg p-8 shadow-[var(--shadow-card)] border border-border">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Indice Valeur Employé
                  </div>
                  <div className="font-display text-2xl font-bold mt-1">Aïcha Diop</div>
                  <div className="text-sm text-muted-foreground">Responsable Sécurité</div>
                </div>
                <div className="text-right">
                  <div className="font-display text-4xl font-bold text-primary">87</div>
                  <div className="text-xs text-primary font-semibold">Excellent</div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: "Productivité", value: 92, color: "bg-primary" },
                  { label: "Discipline", value: 88, color: "bg-primary/80" },
                  { label: "Fiabilité", value: 84, color: "bg-primary/70" },
                  { label: "Impact", value: 79, color: "bg-primary/60" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium">{s.label}</span>
                      <span className="text-muted-foreground">{s.value}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full rounded-full ${s.color} transition-all`}
                        style={{ width: `${s.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-border flex items-center gap-3 text-sm">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span className="text-muted-foreground">
                  <span className="font-semibold text-foreground">+12%</span> vs mois dernier —
                  candidate à promouvoir
                </span>
              </div>
            </div>
          </div>

          {/* Right: Feature list */}
          <div>
            <div className="inline-block px-2.5 py-1 rounded-md bg-card border border-border text-foreground/70 text-xs font-semibold uppercase tracking-wider mb-4">
              Pensé pour le terrain
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5">
              Des décisions RH basées sur la donnée, pas sur l'intuition.
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              YASAMI CORE+ donne à la direction la visibilité terrain qui manquait, et aux
              employés la transparence qu'ils méritent.
            </p>

            <ul className="space-y-4">
              {[
                {
                  icon: Smartphone,
                  text: "Mobile-first — fonctionne sur n'importe quel smartphone",
                },
                {
                  icon: Users,
                  text: "Multi-tenant SaaS — isolation totale des données par entreprise",
                },
                {
                  icon: FileBarChart2,
                  text: "Rapports PDF & Excel automatiques chaque mois",
                },
                {
                  icon: Lock,
                  text: "Conformité RGPD & lois locales (consentement géoloc)",
                },
              ].map((f) => (
                <li key={f.text} className="flex items-start gap-3">
                  <span className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <f.icon className="w-4 h-4 text-primary" />
                  </span>
                  <span className="text-foreground/90 leading-relaxed pt-1.5">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
