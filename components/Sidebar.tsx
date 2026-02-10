import {
  BarChart3,
  BookOpen,
  Brain,
  CircleDollarSign,
  Home,
  Megaphone,
  Settings,
  Users
} from 'lucide-react';

const menuItems = [
  { icon: Home, label: 'Главная' },
  { icon: BookOpen, label: 'Записи' },
  { icon: Brain, label: 'ИИ-инсайты' },
  { icon: Megaphone, label: 'Маркетинг' },
  { icon: Users, label: 'Сотрудники' },
  { icon: CircleDollarSign, label: 'Финансы' },
  { icon: BarChart3, label: 'Отчёты' },
  { icon: Settings, label: 'Настройки' }
];

export function Sidebar() {
  return (
    <aside className="hidden h-[calc(100vh-2rem)] w-72 flex-col rounded-3xl border border-line/70 bg-panel/80 p-5 shadow-card backdrop-blur-xl lg:flex">
      <div className="mb-8 px-2">
        <p className="text-xs uppercase tracking-[0.25em] text-indigo-300/80">NEUROSPA™</p>
        <p className="mt-2 text-sm text-slate-400">Навигация платформы</p>
      </div>

      <nav className="space-y-1">
        {menuItems.map(({ icon: Icon, label }, index) => (
          <button
            key={label}
            type="button"
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
              index === 0
                ? 'bg-accent/25 text-indigo-100 shadow-glow'
                : 'text-slate-300 hover:bg-panelMuted hover:text-slate-100'
            }`}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
