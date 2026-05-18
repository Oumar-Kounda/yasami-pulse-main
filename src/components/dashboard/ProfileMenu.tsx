import { Link, useNavigate } from "@tanstack/react-router";
import { User, Settings, LogOut, HelpCircle, CreditCard, Moon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function ProfileMenu() {
  const navigate = useNavigate();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex items-center gap-2 p-1 pr-2 rounded-lg hover:bg-accent transition-colors" aria-label="Profil">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-xs">
            AD
          </div>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <div className="flex items-center gap-3 px-2 py-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-sm">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm truncate">Aïcha Diop</div>
            <div className="text-xs text-muted-foreground truncate">aicha.diop@yasami.app</div>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
          Compte
        </DropdownMenuLabel>
        <DropdownMenuItem className="gap-2 cursor-pointer">
          <User className="w-4 h-4" />
          <span>Mon profil</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="gap-2 cursor-pointer"
          onClick={() => navigate({ to: "/dashboard/settings" })}
        >
          <Settings className="w-4 h-4" />
          <span>Paramètres</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="gap-2 cursor-pointer">
          <CreditCard className="w-4 h-4" />
          <span>Facturation</span>
        </DropdownMenuItem>
        <DropdownMenuItem className="gap-2 cursor-pointer">
          <Moon className="w-4 h-4" />
          <span>Thème sombre</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-2 cursor-pointer" asChild>
          <Link to="/contact">
            <HelpCircle className="w-4 h-4" />
            <span>Aide & support</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="gap-2 cursor-pointer text-destructive focus:text-destructive"
          onClick={() => navigate({ to: "/" })}
        >
          <LogOut className="w-4 h-4" />
          <span>Se déconnecter</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
