'use client';

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';

type ChartPoint = {
  day: string;
  bookings: number;
  revenue: number;
};

type LineChartProps = {
  data: ChartPoint[];
};

export function LineChartCard({ data }: LineChartProps) {
  return (
    <section className="rounded-3xl border border-line/70 bg-panel/80 p-6 shadow-card">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">Записи и выручка</h2>
        <p className="text-sm text-slate-400">Обновлено 5 минут назад</p>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#6b5cff" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#6b5cff" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e2a4d" strokeDasharray="3 3" />
            <XAxis dataKey="day" stroke="#8ca3d7" />
            <YAxis yAxisId="left" stroke="#8ca3d7" />
            <YAxis yAxisId="right" orientation="right" stroke="#8ca3d7" />
            <Tooltip
              contentStyle={{
                background: '#0d1326',
                border: '1px solid #28345b',
                borderRadius: 12,
                color: '#dbe8ff'
              }}
            />
            <Legend />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              name="Выручка (млн ₸)"
              stroke="#6b5cff"
              fill="url(#revenueGradient)"
              strokeWidth={2.5}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="bookings"
              name="Записи"
              stroke="#8b9cff"
              strokeWidth={2.5}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
