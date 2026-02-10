const periods = ['Сегодня', '7 дней', '30 дней'];

export function Topbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line/70 bg-panel/70 px-6 py-4 shadow-card backdrop-blur-xl">
      <div>
        <h1 className="text-2xl font-semibold tracking-wide text-indigo-100">NEUROSPA™</h1>
        <p className="text-sm text-slate-400">Цифровой директор SPA</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex rounded-xl border border-line bg-panelMuted/70 p-1">
          {periods.map((period, idx) => (
            <button
              key={period}
              type="button"
              className={`rounded-lg px-4 py-2 text-sm transition ${
                idx === 1
                  ? 'bg-accent text-white shadow-glow'
                  : 'text-slate-300 hover:bg-slate-800/70'
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-line bg-panelMuted/70 px-3 py-2">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-accent to-accentSoft" />
          <div className="hidden text-sm leading-tight text-slate-300 xl:block">
            <p className="font-medium text-slate-100">Екатерина</p>
            <p>Операционный директор</p>
          </div>
        </div>
      </div>
    </header>
  );
}
