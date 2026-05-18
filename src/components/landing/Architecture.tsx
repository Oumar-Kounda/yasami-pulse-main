import { Building2, Users, Database, Server, ShieldCheck, Zap, Globe, ClipboardCheck, UserPlus, Crown, Rocket, CheckCircle2 } from "lucide-react";

const tenants = [
  { name: "Entreprise A (PME A)", admin: "Oumar", employees: ["Ali", "Jean"], color: "from-[oklch(0.62_0.25_15)] to-[oklch(0.78_0.18_55)]" },
  { name: "Entreprise B (PME B)", admin: "Marie", employees: ["Paul", "Sophie"], color: "from-[oklch(0.48_0.22_305)] to-[oklch(0.62_0.25_15)]" },
];

const steps = [
  { n: 1, title: "Inscription", desc: "La PME crée son compte et remplit ses informations.", icon: ClipboardCheck },
  { n: 2, title: "Création entreprise", desc: "Le système crée un nouveau tenant isolé automatiquement.", icon: Building2 },
  { n: 3, title: "Création admin", desc: "Un compte admin est créé et invite ses employés.", icon: Crown },
  { n: 4, title: "Utilisation", desc: "L'équipe accède à l'app et travaille immédiatement.", icon: Rocket },
];

const guarantees = [
  { label: "Données séparées", icon: ShieldCheck },
  { label: "Sécurisé", icon: ShieldCheck },
  { label: "Mises à jour automatiques", icon: Zap },
  { label: "Accessible partout", icon: Globe },
];

export function Architecture() {
  return (
    <section id="architecture" className="py-24 bg-[var(--gradient-subtle)]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/40 text-secondary-foreground text-xs font-bold uppercase tracking-wider mb-4">
            Architecture SaaS Multi-tenant
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Une plateforme,{" "}
            <span className="bg-[var(--gradient-primary)] bg-clip-text text-transparent">
              des milliers d'entreprises
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Chaque PME possède son propre espace isolé, ses données et ses utilisateurs. Une seule application, déployée et mise à jour pour tous.
          </p>
        </div>

        {/* Architecture diagram */}
        <div className="grid lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-6 items-center mb-20">
          {/* Tenants */}
          <div className="space-y-4">
            {tenants.map((t) => (
              <div key={t.name} className="bg-card rounded-2xl p-5 border border-border shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${t.color} flex items-center justify-center text-white`}>
                    <Building2 className="w-4 h-4" />
                  </div>
                  <span className="font-bold text-sm">{t.name}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm bg-secondary/20 rounded-lg px-3 py-2">
                    <Crown className="w-3.5 h-3.5 text-secondary-foreground" />
                    <span className="font-medium">{t.admin}</span>
                    <span className="text-xs text-muted-foreground">· Admin</span>
                  </div>
                  {t.employees.map((e) => (
                    <div key={e} className="flex items-center gap-2 text-sm text-muted-foreground px-3 py-1.5">
                      <Users className="w-3.5 h-3.5" />
                      {e}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:flex flex-col items-center text-primary/60">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-primary" />
            <div className="text-2xl">→</div>
          </div>

          {/* App center */}
          <div className="bg-[var(--gradient-hero)] rounded-3xl p-8 text-white shadow-[var(--shadow-elegant)]">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur mx-auto mb-4">
              <Server className="w-7 h-7" />
            </div>
            <h3 className="font-display font-bold text-xl text-center mb-4">Application YASAMI</h3>
            <ul className="space-y-2 text-sm">
              {["Une seule application", "Données isolées par entreprise", "Déploiement unique"].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[oklch(0.92_0.18_100)] shrink-0" />
                  <span className="opacity-95">{x}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden lg:flex flex-col items-center text-primary/60">
            <div className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
            <div className="text-2xl">→</div>
          </div>

          {/* DB */}
          <div className="bg-card rounded-2xl p-5 border border-border shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-[var(--gradient-primary)] flex items-center justify-center text-white">
                <Database className="w-4 h-4" />
              </div>
              <span className="font-bold text-sm">Base de données unique</span>
            </div>
            <div className="space-y-2 text-xs font-mono">
              {[
                { t: "companies", c: "id, name, created_at" },
                { t: "users", c: "id, email, role, company_id" },
                { t: "employees", c: "id, name, poste, company_id" },
              ].map((tb) => (
                <div key={tb.t} className="bg-muted rounded-lg p-2.5 border-l-2 border-primary">
                  <div className="font-bold text-primary">{tb.t}</div>
                  <div className="text-muted-foreground text-[10px] mt-0.5">{tb.c}</div>
                </div>
              ))}
              <div className="text-center text-muted-foreground text-[10px] pt-1">
                + autres tables liées via <span className="text-primary">company_id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Guarantees row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {guarantees.map((g) => (
            <div key={g.label} className="bg-card rounded-xl p-4 border border-border flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary/30 flex items-center justify-center text-secondary-foreground">
                <g.icon className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">{g.label}</span>
            </div>
          ))}
        </div>

        {/* Onboarding 4 steps */}
        <div className="text-center mb-10">
          <h3 className="font-display text-3xl font-bold mb-3">
            Comment ça marche pour une nouvelle PME ?
          </h3>
          <p className="text-muted-foreground">4 étapes, moins de 5 minutes pour être opérationnel.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((s, i) => (
            <div key={s.n} className="relative bg-card rounded-2xl p-6 border border-border shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] hover:-translate-y-1 transition-all">
              <div className="absolute -top-3 -left-3 w-9 h-9 rounded-xl bg-[var(--gradient-primary)] text-white flex items-center justify-center font-bold text-sm shadow-md">
                {s.n}
              </div>
              <div className="w-12 h-12 rounded-xl bg-secondary/30 flex items-center justify-center text-secondary-foreground mb-4 mt-2">
                <s.icon className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold mb-2">{s.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-2 text-primary/40 text-xl">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
