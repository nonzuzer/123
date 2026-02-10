type AiInsightsProps = {
  insights: string[];
};

export function AiInsights({ insights }: AiInsightsProps) {
  return (
    <section className="rounded-3xl border border-indigo-400/30 bg-panel/85 p-6 shadow-glow">
      <h2 className="text-lg font-semibold text-indigo-100">Рекомендации ИИ NEUROSPA™</h2>
      <ul className="mt-5 space-y-3">
        {insights.map((item) => (
          <li
            key={item}
            className="rounded-xl border border-line/60 bg-panelMuted/70 px-4 py-3 text-sm text-slate-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
