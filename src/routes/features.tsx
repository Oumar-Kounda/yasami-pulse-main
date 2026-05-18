import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Features } from "@/components/landing/Features";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Lock, Globe2, Zap } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Fonctionnalités — YASAMI CORE+" },
      {
        name: "description",
        content:
          "Indice Valeur Employé, dashboards temps réel, multi-tenant, mobile-first, conformité RGPD. Tout pour décider avec la donnée.",
      },
      { property: "og:title", content: "Fonctionnalités — YASAMI CORE+" },
      {
        property: "og:description",
        content: "Décisions RH basées sur la donnée : IVE, dashboards, multi-tenant, mobile-first.",
      },
    ],
  }),
  component: FeaturesPage,
});

const extras = [
  {
    icon: Smartphone,
    title: "Mobile-first",
    desc: "100% fonctionnel sur n'importe quel smartphone, même avec une connexion limitée.",
  },
  {
    icon: Globe2,
    title: "Multi-tenant",
    desc: "Isolation totale des données par entreprise. Chaque PME garde le contrôle.",
  },
  {
    icon: Zap,
    title: "Temps réel",
    desc: "Tableaux de bord rafraîchis en direct, alertes instantanées sur les anomalies.",
  },
  {
    icon: Lock,
    title: "Sécurité",
    desc: "Chiffrement, RGPD, conservation 2 ans, consentement géoloc explicite.",
  },
];

function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      <main className="pt-32 pb-12">
        <section className="container mx-auto px-6 text-center max-w-3xl">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Fonctionnalités
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-5">
            Conçu pour le terrain africain.
          </h1>
          <p className="text-muted-foreground text-lg">
            Chaque fonctionnalité a été pensée avec les PME du Sénégal, de la Côte d'Ivoire,
            du Cameroun et du Mali.
          </p>
        </section>

        <Features />

        <section className="container mx-auto px-6 py-16">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extras.map((e) => (
              <div
                key={e.title}
                className="p-6 rounded-2xl bg-card border border-border shadow-[var(--shadow-card)] hover:-translate-y-1 transition-transform"
              >
                <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <e.icon className="w-5 h-5 text-primary" />
                </span>
                <h3 className="font-display font-bold mb-1">{e.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{e.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="container mx-auto px-6 py-12 text-center">
          <Button asChild variant="hero" size="xl">
            <Link to="/pricing">
              Voir les tarifs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}
