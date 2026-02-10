import { AiInsights } from '@/components/AiInsights';
import { KpiCard } from '@/components/KpiCard';
import { LineChartCard } from '@/components/LineChart';
import { Sidebar } from '@/components/Sidebar';
import { StaffTable } from '@/components/StaffTable';
import { StatPanel } from '@/components/StatPanel';
import { Topbar } from '@/components/Topbar';
import {
  aiInsights,
  chartData,
  financeStats,
  kpiData,
  marketingStats,
  staffData
} from '@/lib/mock';

export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1440px] gap-5 p-4 xl:p-6">
      <Sidebar />

      <div className="flex flex-1 flex-col gap-5">
        <Topbar />

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-5">
          {kpiData.map((kpi) => (
            <KpiCard key={kpi.title} title={kpi.title} value={kpi.value} delta={kpi.delta} />
          ))}
        </section>

        <section className="grid grid-cols-1 gap-5 2xl:grid-cols-[2fr_1fr]">
          <LineChartCard data={chartData} />
          <AiInsights insights={aiInsights} />
        </section>

        <StaffTable staff={staffData} />

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <StatPanel title="Маркетинг" items={marketingStats} />
          <StatPanel title="Финансы" items={financeStats} />
        </section>
      </div>
    </main>
  );
}
