import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/employees")({
  component: EmployeesPage,
});

const employees = [
  { name: "Aïcha Diop", role: "Resp. Sécurité", dept: "Sécurité", ive: 92, status: "active" },
  { name: "Cheikh Fall", role: "Chef de chantier", dept: "BTP", ive: 89, status: "active" },
  { name: "Marième Sy", role: "Assistante RH", dept: "Administration", ive: 87, status: "active" },
  { name: "Mamadou Sow", role: "Agent de sécurité", dept: "Sécurité", ive: 84, status: "active" },
  { name: "Fatou Ndiaye", role: "Magasinière", dept: "Logistique", ive: 82, status: "active" },
  { name: "Ousmane Diop", role: "Maçon", dept: "BTP", ive: 65, status: "active" },
  { name: "Aminata Ba", role: "Comptable", dept: "Administration", ive: 88, status: "leave" },
  { name: "Ibrahim Touré", role: "Agent", dept: "Sécurité", ive: 42, status: "warning" },
];

const statusMap = {
  active: { label: "Actif", cls: "bg-primary/10 text-primary" },
  leave: { label: "Congé", cls: "bg-primary-glow/10 text-primary-glow" },
  warning: { label: "Alerte", cls: "bg-destructive/10 text-destructive" },
};

function EmployeesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Employés</h1>
          <p className="text-muted-foreground mt-1">127 employés · 4 départements</p>
        </div>
        <Button variant="hero" size="sm">
          <Plus className="w-4 h-4" />
          Ajouter un employé
        </Button>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] overflow-hidden">
        <div className="p-4 border-b border-border flex gap-3 items-center">
          <div className="flex-1 relative max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              placeholder="Rechercher par nom, rôle, département..."
              className="w-full h-9 pl-10 pr-3 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring focus:outline-none"
            />
          </div>
          <select className="h-9 px-3 rounded-lg border border-input bg-background text-sm">
            <option>Tous les départements</option>
            <option>Sécurité</option>
            <option>BTP</option>
            <option>Administration</option>
            <option>Logistique</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-accent/50 text-muted-foreground text-xs uppercase">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Employé</th>
                <th className="text-left px-6 py-3 font-medium">Département</th>
                <th className="text-left px-6 py-3 font-medium">IVE</th>
                <th className="text-left px-6 py-3 font-medium">Statut</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((e) => {
                const s = statusMap[e.status as keyof typeof statusMap];
                const iveColor =
                  e.ive >= 80 ? "text-primary" : e.ive >= 60 ? "text-secondary" : "text-destructive";
                return (
                  <tr key={e.name} className="border-t border-border hover:bg-accent/30 cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground text-xs font-bold flex items-center justify-center">
                          {e.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <div className="font-medium">{e.name}</div>
                          <div className="text-xs text-muted-foreground">{e.role}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{e.dept}</td>
                    <td className={`px-6 py-4 font-display font-bold ${iveColor}`}>{e.ive}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${s.cls}`}>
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
