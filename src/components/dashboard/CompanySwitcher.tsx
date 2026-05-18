import { useState } from "react";
import { Check, ChevronsUpDown, Building2, Plus } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

type Company = {
  id: string;
  name: string;
  plan: "Starter" | "Business" | "Enterprise";
  city: string;
};

const companies: Company[] = [
  { id: "1", name: "YASAMI Demo", plan: "Business", city: "Dakar" },
  { id: "2", name: "Sahel Sécurité", plan: "Enterprise", city: "Abidjan" },
  { id: "3", name: "BTP Cameroun SARL", plan: "Business", city: "Douala" },
  { id: "4", name: "Mali Logistics", plan: "Starter", city: "Bamako" },
];

export function CompanySwitcher() {
  const [active, setActive] = useState<Company>(companies[0]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 px-3 h-9 rounded-lg border border-border bg-background hover:bg-accent text-sm font-medium transition-colors min-w-0 max-w-[220px]">
          <span className="w-6 h-6 rounded bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
            {active.name.charAt(0)}
          </span>
          <span className="truncate flex-1 text-left">{active.name}</span>
          <ChevronsUpDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-72">
        <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
          Vos entreprises
        </DropdownMenuLabel>
        {companies.map((c) => (
          <DropdownMenuItem
            key={c.id}
            onClick={() => setActive(c)}
            className="gap-3 py-2.5 cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-sm font-bold shrink-0">
              {c.name.charAt(0)}
            </span>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm truncate">{c.name}</div>
              <div className="text-xs text-muted-foreground">
                {c.plan} · {c.city}
              </div>
            </div>
            <Check
              className={cn(
                "w-4 h-4 text-primary shrink-0",
                active.id === c.id ? "opacity-100" : "opacity-0",
              )}
            />
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2 cursor-pointer">
          <Plus className="w-4 h-4" />
          <span className="text-sm">Ajouter une entreprise</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="gap-2 cursor-pointer">
          <Building2 className="w-4 h-4" />
          <span className="text-sm">Gérer les entreprises</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
