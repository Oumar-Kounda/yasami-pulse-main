import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/modules" as const, label: "Modules" },
  { to: "/features" as const, label: "Fonctionnalités" },
  { to: "/pricing" as const, label: "Tarifs" },
  { to: "/contact" as const, label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/40 backdrop-blur-2xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_20px_oklch(0.72_0.17_162/0.4)] group-hover:shadow-[0_0_30px_oklch(0.72_0.17_162/0.6)] transition-all">
            <span className="w-4 h-4 bg-background rotate-45" />
          </span>
          <span className="text-xl font-extrabold tracking-tighter text-foreground">
            YASAMI <span className="text-primary">CORE+</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeProps={{ className: "text-primary" }}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/login"
            className="px-5 py-2 text-sm font-semibold border border-white/10 rounded-lg hover:bg-white/5 transition-all"
          >
            Connexion
          </Link>
          <Link
            to="/signup"
            className="px-5 py-2 text-sm font-extrabold bg-primary text-primary-foreground rounded-lg shadow-[0_0_20px_oklch(0.72_0.17_162/0.3)] hover:shadow-[0_0_35px_oklch(0.72_0.17_162/0.5)] transition-all"
          >
            Essai Gratuit
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-2xl border-b border-white/10">
          <div className="container mx-auto px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-muted-foreground hover:text-primary"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="px-5 py-2 text-sm font-semibold border border-white/10 rounded-lg text-center"
            >
              Connexion
            </Link>
            <Link
              to="/signup"
              onClick={() => setOpen(false)}
              className="px-5 py-2 text-sm font-extrabold bg-primary text-primary-foreground rounded-lg text-center"
            >
              Essai Gratuit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
