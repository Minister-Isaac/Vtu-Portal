import DashboardMetricCard from '../DashboardMetricCard';
import { Wallet, TrendingUp, TrendingDown, Users } from 'lucide-react';

export default function DashboardMetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6 bg-background">
      <DashboardMetricCard
        title="Total Fundings"
        value="2,450,000"
        icon={<Wallet className="w-5 h-5" />}
        trend={{ value: 12.5, isPositive: true }}
      />
      <DashboardMetricCard
        title="Total Expenses"
        value="1,830,000"
        icon={<TrendingDown className="w-5 h-5" />}
        trend={{ value: 8.3, isPositive: true }}
      />
      <DashboardMetricCard
        title="Profit"
        value="620,000"
        icon={<TrendingUp className="w-5 h-5" />}
        trend={{ value: 25.7, isPositive: true }}
      />
      <DashboardMetricCard
        title="Active Users"
        value="1,247"
        icon={<Users className="w-5 h-5" />}
        prefix=""
      />
    </div>
  );
}
