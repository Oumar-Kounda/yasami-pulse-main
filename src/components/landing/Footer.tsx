export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-2xl py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 bg-primary rounded flex items-center justify-center shadow-[0_0_20px_oklch(0.72_0.17_162/0.4)]">
                <span className="w-4 h-4 bg-background rotate-45" />
              </span>
              <span className="text-lg font-extrabold tracking-tighter text-foreground">
                YASAMI <span className="text-primary">CORE+</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Work Intelligence Platform pour PME africaines.
            </p>
          </div>
          {[
            { title: "Produit", links: ["Modules", "Tarifs", "Sécurité", "API"] },
            { title: "Entreprise", links: ["À propos", "Blog", "Carrières", "Contact"] },
            { title: "Légal", links: ["Confidentialité", "CGU", "RGPD", "Cookies"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-[10px] font-mono uppercase tracking-widest text-primary mb-3">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_12px_oklch(0.72_0.17_162/1)] animate-pulse" />
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
              CORE SERVICE: OPERATIONAL · LATENCY 14MS
            </span>
          </div>
          <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
            © 2026 YASAMI · DAKAR_HQ_S1
          </p>
        </div>
      </div>
    </footer>
  );
}
