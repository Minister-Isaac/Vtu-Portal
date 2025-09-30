import ExpenseBreakdownChart from '../ExpenseBreakdownChart';

export default function ExpenseBreakdownChartExample() {
  const mockData = [
    { name: 'Airtime', value: 450000, color: 'hsl(var(--chart-1))' },
    { name: 'Data', value: 680000, color: 'hsl(var(--chart-2))' },
    { name: 'TV', value: 420000, color: 'hsl(var(--chart-3))' },
    { name: 'Electricity', value: 280000, color: 'hsl(var(--chart-4))' },
    { name: 'Others', value: 100000, color: 'hsl(var(--chart-5))' },
  ];

  return (
    <div className="p-6 bg-background">
      <ExpenseBreakdownChart data={mockData} />
    </div>
  );
}
