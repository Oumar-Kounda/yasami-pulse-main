import { createFileRoute } from "@tanstack/react-router";
import { QrCode, Download, MapPin, Clock, CheckCircle2, AlertCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/track")({
  component: TrackPage,
});

const records = [
  { name: "Mamadou Sow", time: "07:58", status: "present", zone: "Siège · Dakar" },
  { name: "Aminata Ba", time: "08:02", status: "present", zone: "Siège · Dakar" },
  { name: "Cheikh Fall", time: "08:18", status: "late", zone: "Chantier Yoff" },
  { name: "Marième Sy", time: "08:00", status: "present", zone: "Siège · Dakar" },
  { name: "Ousmane Diop", time: "—", status: "absent", zone: "—" },
  { name: "Fatou Ndiaye", time: "08:05", status: "present", zone: "Entrepôt · Pikine" },
  { name: "Ibrahim Touré", time: "08:34", status: "late", zone: "Siège · Dakar" },
];

const statusMap = {
  present: { label: "Présent", icon: CheckCircle2, cls: "bg-primary/10 text-primary" },
  late: { label: "Retard", icon: AlertCircle, cls: "bg-secondary/10 text-secondary" },
  absent: { label: "Absent", icon: XCircle, cls: "bg-destructive/10 text-destructive" },
};

function TrackPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Présence</h1>
          <p className="text-muted-foreground mt-1">Suivi en temps réel · 24 avril 2026</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4" />
            Exporter
          </Button>
          <Button variant="hero" size="sm">
            <QrCode className="w-4 h-4" />
            Générer un QR
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Présents", value: "112", icon: CheckCircle2, cls: "text-primary" },
          { label: "Retards", value: "8", icon: AlertCircle, cls: "text-secondary" },
          { label: "Absents", value: "7", icon: XCircle, cls: "text-destructive" },
          { label: "Heures sup.", value: "23h", icon: Clock, cls: "text-primary-glow" },
        ].map((s) => (
          <div key={s.label} className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)]">
            <s.icon className={`w-5 h-5 ${s.cls} mb-3`} />
            <div className="font-display text-2xl font-bold">{s.value}</div>
            <div className="text-xs text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>

      {/* QR Card */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[var(--gradient-hero)] text-primary-foreground rounded-xl p-6 shadow-[var(--shadow-elegant)]">
          <QrCode className="w-8 h-8 mb-4 opacity-90" />
          <h3 className="font-display font-bold text-lg mb-1">QR de pointage actif</h3>
          <p className="text-sm opacity-90 mb-4">
            Code unique pour le siège de Dakar. Régénéré toutes les 24h.
          </p>
          <div className="bg-primary-foreground/15 backdrop-blur rounded-lg p-3 font-mono text-xs break-all">
            yasami://chk/STG-DKR-2604-A8F2
          </div>
        </div>

        <div className="md:col-span-2 bg-card rounded-xl p-6 border border-border shadow-[var(--shadow-card)]">
          <h3 className="font-display font-bold text-lg mb-4">Zones de pointage</h3>
          <ul className="space-y-3">
            {[
              { name: "Siège · Dakar", count: 78, total: 90 },
              { name: "Chantier Yoff", count: 22, total: 25 },
              { name: "Entrepôt · Pikine", count: 12, total: 12 },
            ].map((z) => (
              <li key={z.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    {z.name}
                  </span>
                  <span className="text-muted-foreground">
                    {z.count} / {z.total}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-[var(--gradient-primary)] rounded-full"
                    style={{ width: `${(z.count / z.total) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Table */}
      <div className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] overflow-hidden">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-display font-bold">Pointages du jour</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent/50 text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Employé</th>
                <th className="text-left px-6 py-3 font-medium">Heure</th>
                <th className="text-left px-6 py-3 font-medium">Zone</th>
                <th className="text-left px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => {
                const s = statusMap[r.status as keyof typeof statusMap];
                return (
                  <tr key={r.name} className="border-t border-border hover:bg-accent/30">
                    <td className="px-6 py-4 font-medium">{r.name}</td>
                    <td className="px-6 py-4 font-mono">{r.time}</td>
                    <td className="px-6 py-4 text-muted-foreground">{r.zone}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${s.cls}`}>
                        <s.icon className="w-3 h-3" />
                        {s.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
