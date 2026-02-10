type StatItem = {
  label: string;
  value: string;
  delta: string;
};

type StatPanelProps = {
  title: string;
  items: StatItem[];
};

export function StatPanel({ title, items }: StatPanelProps) {
  return (
    <section className="rounded-3xl border border-line/70 bg-panel/80 p-6 shadow-card">
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <article
            key={item.label}
            className="rounded-xl border border-line/60 bg-panelMuted/60 px-4 py-3"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-base font-semibold text-indigo-100">{item.value}</p>
              <p className="text-sm text-indigo-300">{item.delta}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
