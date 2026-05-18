import { Bell, Check, Clock, AlertTriangle, CheckCircle2, MessageSquare } from "lucide-react";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type Notification = {
  id: string;
  type: "task" | "alert" | "conflict" | "message";
  title: string;
  description: string;
  time: string;
  read: boolean;
};

const initial: Notification[] = [
  {
    id: "1",
    type: "alert",
    title: "Retard détecté",
    description: "Moussa Ndiaye a 3 retards ce mois-ci.",
    time: "Il y a 5 min",
    read: false,
  },
  {
    id: "2",
    type: "task",
    title: "Tâche validée",
    description: "Inspection chantier Almadies — terminée à 100%.",
    time: "Il y a 1 h",
    read: false,
  },
  {
    id: "3",
    type: "conflict",
    title: "Nouvel arbitrage",
    description: "Fatou Sow a déposé une contestation de sanction.",
    time: "Il y a 3 h",
    read: false,
  },
  {
    id: "4",
    type: "message",
    title: "Rapport mensuel prêt",
    description: "Synthèse présence Mars 2026 disponible.",
    time: "Hier",
    read: true,
  },
  {
    id: "5",
    type: "task",
    title: "5 tâches en attente",
    description: "Validation requise pour le secteur BTP.",
    time: "Hier",
    read: true,
  },
];

const iconMap = {
  task: { Icon: CheckCircle2, color: "text-primary bg-primary/10" },
  alert: { Icon: AlertTriangle, color: "text-secondary bg-secondary/10" },
  conflict: { Icon: AlertTriangle, color: "text-destructive bg-destructive/10" },
  message: { Icon: MessageSquare, color: "text-muted-foreground bg-muted" },
};

export function NotificationsMenu() {
  const [items, setItems] = useState(initial);
  const unread = items.filter((i) => !i.read).length;

  const markAllRead = () => setItems(items.map((i) => ({ ...i, read: true })));
  const markRead = (id: string) =>
    setItems(items.map((i) => (i.id === id ? { ...i, read: true } : i)));

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="relative p-2 rounded-lg hover:bg-accent transition-colors" aria-label="Notifications">
          <Bell className="w-5 h-5" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-bold flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-96 p-0">
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <div>
            <div className="font-semibold text-sm">Notifications</div>
            <div className="text-xs text-muted-foreground">
              {unread} non lue{unread > 1 ? "s" : ""}
            </div>
          </div>
          {unread > 0 && (
            <button
              onClick={markAllRead}
              className="text-xs text-primary hover:underline flex items-center gap-1"
            >
              <Check className="w-3 h-3" />
              Tout marquer lu
            </button>
          )}
        </div>
        <div className="max-h-[400px] overflow-y-auto">
          {items.map((n) => {
            const { Icon, color } = iconMap[n.type];
            return (
              <button
                key={n.id}
                onClick={() => markRead(n.id)}
                className={cn(
                  "w-full flex items-start gap-3 px-4 py-3 hover:bg-accent text-left border-b border-border last:border-0 transition-colors",
                  !n.read && "bg-accent/40",
                )}
              >
                <div className={cn("w-9 h-9 rounded-lg flex items-center justify-center shrink-0", color)}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-medium text-sm">{n.title}</div>
                    {!n.read && <span className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                    {n.description}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5">
                    <Clock className="w-3 h-3" />
                    {n.time}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <div className="border-t border-border p-2">
          <button className="w-full text-center text-sm text-primary hover:bg-accent rounded-md py-2 font-medium transition-colors">
            Voir toutes les notifications
          </button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
