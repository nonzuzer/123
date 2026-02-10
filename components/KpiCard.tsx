type KpiCardProps = {
  title: string;
  value: string;
  delta: string;
};

export function KpiCard({ title, value, delta }: KpiCardProps) {
  return (
    <article className="rounded-2xl border border-line/70 bg-panel/80 p-5 shadow-card">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-3 text-2xl font-semibold text-indigo-100">{value}</p>
      <p className="mt-2 text-sm text-indigo-300">{delta}</p>
    </article>
  );
}
