import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="relative overflow-hidden rounded-xl bg-secondary p-12 md:p-20 text-center border border-border shadow-[var(--shadow-elegant)]">
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              color: "white",
            }}
          />
          <div className="relative max-w-2xl mx-auto text-secondary-foreground">
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-5 tracking-tight">
              Prêt à moderniser votre gestion RH ?
            </h2>
            <p className="text-base md:text-lg opacity-80 mb-8">
              Échangez avec un expert YASAMI : analyse de vos besoins, démonstration ciblée et
              estimation ROI en 15 minutes.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="default" size="lg" className="group bg-background text-foreground hover:bg-background/90">
                Réserver une démo
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-secondary-foreground/30 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-secondary-foreground"
              >
                Parler à un expert
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
