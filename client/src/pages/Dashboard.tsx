import DashboardMetricCard from "@/components/DashboardMetricCard";
import RevenueChart from "@/components/RevenueChart";
import ExpenseBreakdownChart from "@/components/ExpenseBreakdownChart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Wallet, TrendingUp, TrendingDown, Users, Activity } from "lucide-react";

//todo: remove mock functionality
const revenueData = [
  { date: 'Mon', fundings: 450000, expenses: 320000, profit: 130000 },
  { date: 'Tue', fundings: 520000, expenses: 380000, profit: 140000 },
  { date: 'Wed', fundings: 480000, expenses: 350000, profit: 130000 },
  { date: 'Thu', fundings: 590000, expenses: 420000, profit: 170000 },
  { date: 'Fri', fundings: 610000, expenses: 450000, profit: 160000 },
  { date: 'Sat', fundings: 380000, expenses: 280000, profit: 100000 },
  { date: 'Sun', fundings: 420000, expenses: 310000, profit: 110000 },
];

//todo: remove mock functionality
const expenseData = [
  { name: 'Airtime', value: 450000, color: 'hsl(var(--chart-1))' },
  { name: 'Data', value: 680000, color: 'hsl(var(--chart-2))' },
  { name: 'TV', value: 420000, color: 'hsl(var(--chart-3))' },
  { name: 'Electricity', value: 280000, color: 'hsl(var(--chart-4))' },
  { name: 'Others', value: 100000, color: 'hsl(var(--chart-5))' },
];

//todo: remove mock functionality
const topUsers = [
  { name: "Mike Johnson", role: "API User", amount: 850000 },
  { name: "Sarah Smith", role: "Reseller", amount: 420000 },
  { name: "John Doe", role: "Normal", amount: 150000 },
];

//todo: remove mock functionality
const recentTransactions = [
  { id: "TXN001", user: "John Doe", service: "Airtime", amount: 500, status: "success" },
  { id: "TXN002", user: "Sarah Smith", service: "Data", amount: 1500, status: "success" },
  { id: "TXN003", user: "Mike Johnson", service: "TV", amount: 5000, status: "pending" },
  { id: "TXN004", user: "John Doe", service: "Electricity", amount: 3000, status: "failed" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Financial & operational overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RevenueChart data={revenueData} onPeriodChange={(period) => console.log('Period:', period)} />
        </div>
        <ExpenseBreakdownChart data={expenseData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Top Spenders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topUsers.map((user, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-muted-foreground">{user.role}</p>
                  </div>
                  <p className="font-mono font-semibold">₦{user.amount.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((txn) => (
                <div key={txn.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Activity className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium">{txn.user}</p>
                      <p className="text-xs text-muted-foreground">{txn.service} • ₦{txn.amount.toLocaleString()}</p>
                    </div>
                  </div>
                  <Badge variant={txn.status === "success" ? "default" : txn.status === "pending" ? "secondary" : "destructive"}>
                    {txn.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
