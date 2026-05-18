import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  Search,
  Users,
  ClipboardList,
  Scale,
  QrCode,
  ArrowRight,
  CornerDownLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ResultType = "employee" | "task" | "conflict" | "page";

type SearchResult = {
  id: string;
  type: ResultType;
  title: string;
  subtitle: string;
  to: string;
};

const dataset: SearchResult[] = [
  // Employés
  { id: "e1", type: "employee", title: "Aïcha Diop", subtitle: "Admin · Direction", to: "/dashboard/employees" },
  { id: "e2", type: "employee", title: "Moussa Ndiaye", subtitle: "Sécurité · Site Almadies", to: "/dashboard/employees" },
  { id: "e3", type: "employee", title: "Fatou Sow", subtitle: "Administration · Dakar", to: "/dashboard/employees" },
  { id: "e4", type: "employee", title: "Ibrahim Touré", subtitle: "BTP · Chantier Plateau", to: "/dashboard/employees" },
  { id: "e5", type: "employee", title: "Mariama Bah", subtitle: "Logistique · Bamako", to: "/dashboard/employees" },
  // Tâches
  { id: "t1", type: "task", title: "Inspection chantier Almadies", subtitle: "Priorité haute · Échéance demain", to: "/dashboard/tasks" },
  { id: "t2", type: "task", title: "Rapport mensuel sécurité", subtitle: "En cours · 60%", to: "/dashboard/tasks" },
  { id: "t3", type: "task", title: "Maintenance équipements BTP", subtitle: "À faire · Cette semaine", to: "/dashboard/tasks" },
  { id: "t4", type: "task", title: "Audit présence Mars", subtitle: "Validé · Terminé", to: "/dashboard/tasks" },
  // Conflits
  { id: "c1", type: "conflict", title: "Contestation sanction — Fatou Sow", subtitle: "En instruction · Score 78%", to: "/dashboard/judge" },
  { id: "c2", type: "conflict", title: "Désaccord tâche — Équipe BTP", subtitle: "Médiation recommandée", to: "/dashboard/judge" },
  // Pages
  { id: "p1", type: "page", title: "Présence (TRACK)", subtitle: "QR Code & GPS", to: "/dashboard/track" },
  { id: "p2", type: "page", title: "Analytics (BRAIN)", subtitle: "IVE & insights", to: "/dashboard/brain" },
  { id: "p3", type: "page", title: "Paramètres", subtitle: "Configuration entreprise", to: "/dashboard/settings" },
];

const typeMeta: Record<ResultType, { label: string; Icon: typeof Users; color: string }> = {
  employee: { label: "Employé", Icon: Users, color: "text-primary bg-primary/10" },
  task: { label: "Tâche", Icon: ClipboardList, color: "text-secondary bg-secondary/10" },
  conflict: { label: "Conflit", Icon: Scale, color: "text-destructive bg-destructive/10" },
  page: { label: "Page", Icon: QrCode, color: "text-muted-foreground bg-muted" },
};

export function GlobalSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const results = query.trim()
    ? dataset.filter((r) => {
        const q = query.toLowerCase();
        return (
          r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)
        );
      }).slice(0, 8)
    : [];

  // Keyboard shortcut: cmd/ctrl + K
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Click outside
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => setActiveIdx(0), [query]);

  const goTo = (r: SearchResult) => {
    navigate({ to: r.to });
    setOpen(false);
    setQuery("");
  };

  const onInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      goTo(results[activeIdx]);
    }
  };

  return (
    <div ref={containerRef} className="flex-1 max-w-md relative">
      <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onInputKeyDown}
        placeholder="Rechercher employé, tâche, conflit..."
        className="w-full h-9 pl-10 pr-16 rounded-lg border border-input bg-background text-sm focus:ring-2 focus:ring-ring focus:outline-none"
      />
      <kbd className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 items-center gap-0.5 px-1.5 h-5 rounded border border-border bg-muted text-[10px] font-mono text-muted-foreground">
        ⌘K
      </kbd>

      {open && (query.trim() || results.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-lg shadow-lg overflow-hidden z-50">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center text-sm text-muted-foreground">
              Aucun résultat pour <span className="font-medium text-foreground">"{query}"</span>
            </div>
          ) : (
            <>
              <div className="max-h-[400px] overflow-y-auto py-1">
                {results.map((r, idx) => {
                  const { Icon, color, label } = typeMeta[r.type];
                  return (
                    <button
                      key={r.id}
                      onClick={() => goTo(r)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-colors",
                        idx === activeIdx ? "bg-accent" : "hover:bg-accent/50",
                      )}
                    >
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", color)}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{r.title}</div>
                        <div className="text-xs text-muted-foreground truncate">{r.subtitle}</div>
                      </div>
                      <span className="text-[10px] uppercase font-semibold text-muted-foreground tracking-wider shrink-0">
                        {label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                    </button>
                  );
                })}
              </div>
              <div className="border-t border-border px-3 py-2 flex items-center justify-between text-[11px] text-muted-foreground bg-muted/30">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 rounded border border-border bg-background">↑↓</kbd> Naviguer
                  </span>
                  <span className="flex items-center gap-1">
                    <kbd className="px-1 rounded border border-border bg-background"><CornerDownLeft className="w-2.5 h-2.5" /></kbd> Ouvrir
                  </span>
                </div>
                <span>{results.length} résultat{results.length > 1 ? "s" : ""}</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
