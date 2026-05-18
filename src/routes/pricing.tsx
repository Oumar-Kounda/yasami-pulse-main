import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Pricing } from "@/components/landing/Pricing";
import { CTA } from "@/components/landing/CTA";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Tarifs — YASAMI CORE+ : Starter, Business, Enterprise" },
      {
        name: "description",
        content:
          "Tarifs transparents en FCFA pour PME africaines. À partir de 25 000 FCFA/mois. Sans engagement.",
      },
      { property: "og:title", content: "Tarifs — YASAMI CORE+" },
      {
        property: "og:description",
        content: "3 plans à partir de 25 000 FCFA/mois. Adapté au marché africain.",
      },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      <main className="pt-24">
        <section className="container mx-auto px-6 text-center max-w-2xl pt-8">
          <div className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold uppercase tracking-wider mb-4">
            Tarification
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Choisissez le plan qui vous correspond.
          </h1>
          <p className="text-muted-foreground text-lg">
            Sans engagement. 14 jours d'essai gratuit sur le plan Business.
          </p>
        </section>
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
