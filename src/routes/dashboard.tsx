import { createFileRoute, Outlet, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  LayoutDashboard,
  QrCode,
  ClipboardList,
  Scale,
  BrainCircuit,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  FolderKanban,
  Wallet,
  FileText,
  Crown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CompanySwitcher } from "@/components/dashboard/CompanySwitcher";
import { NotificationsMenu } from "@/components/dashboard/NotificationsMenu";
import { ProfileMenu } from "@/components/dashboard/ProfileMenu";
import { GlobalSearch } from "@/components/dashboard/GlobalSearch";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Tableau de bord — YASAMI CORE+" },
      { name: "description", content: "Pilotez votre PME en temps réel." },
    ],
  }),
  component: DashboardLayout,
});

const nav = [
  { to: "/dashboard" as const, label: "Vue d'ensemble", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/employees" as const, label: "Employés", icon: Users },
  { to: "/dashboard/projects" as const, label: "Projets", icon: FolderKanban },
  { to: "/dashboard/tasks" as const, label: "Tâches", icon: ClipboardList },
  { to: "/dashboard/sales" as const, label: "Ventes", icon: Wallet },
  { to: "/dashboard/track" as const, label: "Présence", icon: QrCode },
  { to: "/dashboard/judge" as const, label: "Arbitrage", icon: Scale },
  { to: "/dashboard/brain" as const, label: "Analytics", icon: BrainCircuit },
  { to: "/dashboard/reports" as const, label: "Rapports", icon: FileText },
  { to: "/dashboard/settings" as const, label: "Paramètres", icon: Settings },
];

function DashboardLayout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (!data.session) navigate({ to: "/login" });
      else setChecked(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) navigate({ to: "/login" });
    });
    return () => { active = false; sub.subscription.unsubscribe(); };
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/login" });
  };

  if (!checked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground text-sm font-mono">
        Chargement…
      </div>
    );
  }


  return (
    <div className="min-h-screen bg-accent/30 font-sans antialiased">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 flex items-center justify-between px-6 border-b border-border">
          <Link to="/" className="flex items-center gap-2 font-display font-bold">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground text-sm">
              Y
            </span>
            YASAMI
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.exact }}
              activeProps={{
                className: "bg-primary text-primary-foreground shadow-sm",
              }}
              inactiveProps={{
                className: "text-muted-foreground hover:bg-accent hover:text-foreground",
              }}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all"
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-3 p-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-sm">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">Aïcha Diop</div>
              <div className="text-xs text-muted-foreground truncate">Admin · YASAMI Demo</div>
            </div>
          </div>
          <Link
            to="/super-admin"
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-secondary hover:bg-secondary/10 mb-1 transition-colors"
          >
            <Crown className="w-3.5 h-3.5" />
            Mode Super Admin
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Se déconnecter
          </Button>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        <header className="h-16 bg-card border-b border-border sticky top-0 z-30 flex items-center px-4 lg:px-6 gap-3">
          <button onClick={() => setOpen(true)} className="lg:hidden">
            <Menu className="w-5 h-5" />
          </button>

          <div className="hidden md:block">
            <CompanySwitcher />
          </div>

          <GlobalSearch />

          <div className="flex items-center gap-1">
            <NotificationsMenu />
            <div className="w-px h-6 bg-border mx-1 hidden sm:block" />
            <ProfileMenu />
          </div>
        </header>

        <main className="p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-foreground/30 z-30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}
