export function Stats() {
  const stats = [
    { value: "85%+", label: "Taux de rétention cible" },
    { value: "4", label: "Pays couverts" },
    { value: "105M", label: "FCFA d'impact annuel" },
    { value: "2 ans", label: "Conservation données" },
  ];
  return (
    <section className="py-16 border-y border-border bg-card">
      <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl md:text-4xl font-bold text-primary">
              {s.value}
            </div>
            <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
