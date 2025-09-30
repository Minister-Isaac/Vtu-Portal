import RevenueChart from '../RevenueChart';

export default function RevenueChartExample() {
  const mockData = [
    { date: 'Mon', fundings: 450000, expenses: 320000, profit: 130000 },
    { date: 'Tue', fundings: 520000, expenses: 380000, profit: 140000 },
    { date: 'Wed', fundings: 480000, expenses: 350000, profit: 130000 },
    { date: 'Thu', fundings: 590000, expenses: 420000, profit: 170000 },
    { date: 'Fri', fundings: 610000, expenses: 450000, profit: 160000 },
    { date: 'Sat', fundings: 380000, expenses: 280000, profit: 100000 },
    { date: 'Sun', fundings: 420000, expenses: 310000, profit: 110000 },
  ];

  return (
    <div className="p-6 bg-background">
      <RevenueChart data={mockData} onPeriodChange={(period) => console.log('Period changed:', period)} />
    </div>
  );
}
