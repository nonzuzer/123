type StaffItem = {
  name: string;
  clients: number;
  revenue: string;
  noShow: string;
  progress: number;
};

type StaffTableProps = {
  staff: StaffItem[];
};

export function StaffTable({ staff }: StaffTableProps) {
  return (
    <section className="rounded-3xl border border-line/70 bg-panel/80 p-6 shadow-card">
      <h2 className="mb-4 text-lg font-semibold text-slate-100">Сотрудники</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-slate-400">
            <tr>
              <th className="px-2 py-3 font-medium">Имя</th>
              <th className="px-2 py-3 font-medium">Клиенты</th>
              <th className="px-2 py-3 font-medium">Выручка</th>
              <th className="px-2 py-3 font-medium">No-show</th>
              <th className="px-2 py-3 font-medium">Выполнение плана</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((person) => (
              <tr key={person.name} className="border-t border-line/50 text-slate-200">
                <td className="px-2 py-4">{person.name}</td>
                <td className="px-2 py-4">{person.clients}</td>
                <td className="px-2 py-4">{person.revenue}</td>
                <td className="px-2 py-4">{person.noShow}</td>
                <td className="px-2 py-4">
                  <div className="w-44">
                    <div className="mb-1 flex justify-between text-xs text-slate-400">
                      <span>Прогресс</span>
                      <span>{person.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-800">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-accent to-indigo-300"
                        style={{ width: `${person.progress}%` }}
                      />
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
