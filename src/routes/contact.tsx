import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — YASAMI CORE+" },
      {
        name: "description",
        content: "Réservez une démo personnalisée de YASAMI CORE+. Réponse sous 24h.",
      },
      { property: "og:title", content: "Contact — YASAMI CORE+" },
      {
        property: "og:description",
        content: "Démo personnalisée en 15 minutes. Présents à Dakar, Abidjan, Douala, Bamako.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <Navbar />
      <main className="pt-32 pb-20">
        <section className="container mx-auto px-6 text-center max-w-2xl mb-12">
          <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
            Contact
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Parlons de votre projet.
          </h1>
          <p className="text-muted-foreground text-lg">
            Démo personnalisée, devis sur mesure ou simple question : nous répondons sous 24h.
          </p>
        </section>

        <div className="container mx-auto px-6 grid lg:grid-cols-3 gap-8 max-w-6xl">
          <div className="lg:col-span-2 bg-card rounded-2xl p-8 border border-border shadow-[var(--shadow-card)]">
            {sent ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="font-display text-2xl font-bold mb-2">Message envoyé !</h2>
                <p className="text-muted-foreground">
                  Notre équipe vous recontacte sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Nom complet" type="text" required />
                  <Field label="Entreprise" type="text" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Email professionnel" type="email" required />
                  <Field label="Téléphone" type="tel" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Pays</label>
                  <select className="w-full h-11 px-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-ring focus:outline-none">
                    <option>Sénégal</option>
                    <option>Côte d'Ivoire</option>
                    <option>Cameroun</option>
                    <option>Mali</option>
                    <option>Autre</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Votre message</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Parlez-nous de votre besoin..."
                    className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:ring-2 focus:ring-ring focus:outline-none resize-none"
                  />
                </div>
                <Button type="submit" variant="hero" size="lg" className="w-full">
                  <Send className="w-4 h-4" />
                  Envoyer ma demande
                </Button>
              </form>
            )}
          </div>

          <aside className="space-y-4">
            <InfoCard icon={Mail} title="Email" lines={["contact@yasami.africa", "support@yasami.africa"]} />
            <InfoCard icon={Phone} title="Téléphone" lines={["+221 33 800 00 00", "Lun-Ven 8h-18h GMT"]} />
            <InfoCard icon={MapPin} title="Bureaux" lines={["Dakar · Abidjan", "Douala · Bamako"]} />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Field({ label, type, required }: { label: string; type: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-2">{label}</label>
      <input
        type={type}
        required={required}
        className="w-full h-11 px-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-ring focus:outline-none"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  lines,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
}) {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border shadow-[var(--shadow-card)]">
      <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
        <Icon className="w-5 h-5 text-primary" />
      </span>
      <h3 className="font-display font-bold mb-1">{title}</h3>
      {lines.map((l) => (
        <p key={l} className="text-sm text-muted-foreground">
          {l}
        </p>
      ))}
    </div>
  );
}
