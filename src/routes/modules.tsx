import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Modules } from "@/components/landing/Modules";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/modules")({
  head: () => ({
    meta: [
      { title: "Modules — YASAMI CORE+ : TRACK, TASK, JUDGE, BRAIN" },
      {
        name: "description",
        content:
          "Découvrez les 4 modules de YASAMI CORE+ : suivi présence QR, gestion des tâches, arbitrage des conflits et analytics IA.",
      },
      { property: "og:title", content: "Modules — YASAMI CORE+" },
      {
        property: "og:description",
        content: "4 modules pour piloter votre PME : présence, tâches, arbitrage, analytics.",
      },
    ],
  }),
  component: ModulesPage,
});

function ModulesPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      <main className="pt-32 pb-12">
        <section className="container mx-auto px-6 text-center max-w-3xl">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Modules
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-5">
            4 modules. 1 plateforme. Toute votre RH.
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Activez les modules dont vous avez besoin, ajoutez les autres au fil de votre
            croissance. Tout est intégré nativement.
          </p>
        </section>

        <Modules />

        <section className="container mx-auto px-6 py-12 text-center">
          <Button asChild variant="hero" size="xl">
            <Link to="/contact">
              Réserver une démo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}
