import { createFileRoute } from "@tanstack/react-router";
import { Plus, Calendar, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/dashboard/tasks")({
  component: TasksPage,
});

const columns = [
  {
    key: "todo",
    title: "À faire",
    color: "bg-muted-foreground",
    items: [
      { title: "Inventaire mensuel entrepôt", priority: "high", assignee: "FN", deadline: "26 avr." },
      { title: "Audit sécurité chantier Yoff", priority: "urgent", assignee: "MS", deadline: "25 avr." },
      { title: "Préparer paie d'avril", priority: "normal", assignee: "AD", deadline: "30 avr." },
    ],
  },
  {
    key: "doing",
    title: "En cours",
    color: "bg-secondary",
    items: [
      { title: "Formation nouveaux gardiens", priority: "high", assignee: "CF", deadline: "28 avr.", progress: 60 },
      { title: "Révision contrats fournisseurs", priority: "normal", assignee: "AB", deadline: "29 avr.", progress: 35 },
    ],
  },
  {
    key: "review",
    title: "En validation",
    color: "bg-primary-glow",
    items: [
      { title: "Rapport mensuel sécurité", priority: "high", assignee: "MS", deadline: "24 avr." },
    ],
  },
  {
    key: "done",
    title: "Terminées",
    color: "bg-primary",
    items: [
      { title: "Maintenance climatiseurs siège", priority: "normal", assignee: "OD", deadline: "23 avr." },
      { title: "Livraison équipement Pikine", priority: "high", assignee: "FN", deadline: "22 avr." },
    ],
  },
];

const priorityColors = {
  urgent: "bg-destructive/10 text-destructive border-destructive/20",
  high: "bg-secondary/10 text-secondary border-secondary/20",
  normal: "bg-primary/10 text-primary border-primary/20",
};

function TasksPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Tâches</h1>
          <p className="text-muted-foreground mt-1">
            8 tâches actives · 2 en retard · 12 terminées cette semaine
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Calendar className="w-4 h-4" />
            Calendrier
          </Button>
          <Button variant="hero" size="sm">
            <Plus className="w-4 h-4" />
            Nouvelle tâche
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div key={col.key} className="bg-card rounded-xl border border-border shadow-[var(--shadow-card)] flex flex-col">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${col.color}`} />
                <h3 className="font-display font-bold text-sm">{col.title}</h3>
                <span className="text-xs text-muted-foreground bg-accent px-1.5 py-0.5 rounded">
                  {col.items.length}
                </span>
              </div>
            </div>
            <div className="p-3 space-y-2 flex-1">
              {col.items.map((task, i) => (
                <div
                  key={i}
                  className="bg-background rounded-lg p-3 border border-border hover:border-primary/40 hover:shadow-sm cursor-pointer transition-all"
                >
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h4 className="font-medium text-sm leading-snug">{task.title}</h4>
                  </div>
                  <span
                    className={`inline-block text-[10px] font-semibold uppercase px-2 py-0.5 rounded border ${
                      priorityColors[task.priority as keyof typeof priorityColors]
                    }`}
                  >
                    {task.priority}
                  </span>
                  {"progress" in task && task.progress !== undefined && (
                    <div className="mt-3">
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[var(--gradient-primary)] rounded-full"
                          style={{ width: `${task.progress}%` }}
                        />
                      </div>
                      <div className="text-[10px] text-muted-foreground mt-1">{task.progress}%</div>
                    </div>
                  )}
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-border">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                      {task.assignee}
                    </div>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {task.deadline}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
