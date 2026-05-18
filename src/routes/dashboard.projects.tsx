import { createFileRoute } from "@tanstack/react-router";
import { Plus, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/projects")({
  component: ProjectsPage,
});

const projects = [
  { name: "Refonte site web", client: "Interne", progress: 78, team: 4, deadline: "30 mai", status: "En cours" },
  { name: "Audit sécurité Yoff", client: "Mairie de Dakar", progress: 45, team: 6, deadline: "15 juin", status: "En cours" },
  { name: "Application mobile RH", client: "Interne", progress: 22, team: 3, deadline: "1 juillet", status: "En cours" },
  { name: "Migration ERP", client: "Sahel Logistique", progress: 100, team: 5, deadline: "20 avril", status: "Terminé" },
  { name: "Formation gardiens lot 3", client: "BTP Cameroun", progress: 60, team: 2, deadline: "5 mai", status: "En cours" },
];

function ProjectsPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Projets</h1>
          <p className="text-muted-foreground mt-1">5 projets actifs · 1 terminé ce mois</p>
        </div>
        <Button variant="hero" size="sm">
          <Plus className="w-4 h-4" />
          Nouveau projet
        </Button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div
            key={p.name}
            className="bg-card rounded-xl p-5 border border-border shadow-[var(--shadow-card)] hover:border-primary/40 transition-colors"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="min-w-0">
                <h3 className="font-display font-bold truncate">{p.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{p.client}</p>
              </div>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-1 rounded shrink-0 ${
                  p.status === "Terminé"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                }`}
              >
                {p.status}
              </span>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-muted-foreground">Progression</span>
                <span className="font-semibold">{p.progress}%</span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--gradient-primary)] rounded-full"
                  style={{ width: `${p.progress}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-muted-foreground pt-3 border-t border-border">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                {p.team} membres
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {p.deadline}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
