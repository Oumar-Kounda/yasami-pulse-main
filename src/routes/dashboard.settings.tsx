import { createFileRoute } from "@tanstack/react-router";
import { Building2, Bell, Shield, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display text-3xl font-bold">Paramètres</h1>
        <p className="text-muted-foreground mt-1">Gérez votre entreprise et vos préférences</p>
      </div>

      <Section icon={Building2} title="Entreprise">
        <Field label="Nom de l'entreprise" value="YASAMI Demo SARL" />
        <Field label="Pays" value="Sénégal" />
        <Field label="Adresse" value="Plateau, Dakar" />
        <Field label="Nombre de salariés" value="127" />
      </Section>

      <Section icon={Bell} title="Notifications">
        <Toggle label="Alertes absences" desc="Email immédiat en cas d'absence non justifiée" defaultChecked />
        <Toggle label="Rapports mensuels" desc="Synthèse RH envoyée le 1er de chaque mois" defaultChecked />
        <Toggle label="Conflits ouverts" desc="Notification dès dépôt d'un nouveau dossier" defaultChecked />
        <Toggle label="Employés à risque" desc="Alerte si IVE < 50% pendant 2 mois" />
      </Section>

      <Section icon={Shield} title="Sécurité">
        <Field label="Email administrateur" value="aicha@yasami.africa" />
        <Toggle label="Authentification 2FA" desc="Protection renforcée du compte admin" defaultChecked />
        <Toggle label="Géolocalisation pointage" desc="Vérifier la position lors des scans QR" />
      </Section>

      <Section icon={Globe} title="Localisation">
        <Field label="Langue" value="Français" />
        <Field label="Devise" value="FCFA (XOF)" />
        <Field label="Fuseau horaire" value="GMT (Africa/Dakar)" />
      </Section>

      <div className="flex justify-end gap-3">
        <Button variant="outline">Annuler</Button>
        <Button variant="hero">Enregistrer</Button>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
      <div className="flex items-center gap-3 mb-5 pb-5 border-b border-border">
        <span className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </span>
        <h2 className="font-display font-bold text-lg">{title}</h2>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid sm:grid-cols-3 gap-3 items-center">
      <label className="text-sm text-muted-foreground">{label}</label>
      <input
        defaultValue={value}
        className="sm:col-span-2 h-10 px-3 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring focus:outline-none"
      />
    </div>
  );
}

function Toggle({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  return (
    <label className="flex items-start justify-between gap-4 cursor-pointer">
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      <input type="checkbox" defaultChecked={defaultChecked} className="mt-1 w-10 h-5 accent-primary" />
    </label>
  );
}
