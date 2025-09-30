import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, TrendingUp, Users, Receipt, DollarSign } from "lucide-react";
import DashboardMetricCard from "@/components/DashboardMetricCard";
import RevenueChart from "@/components/RevenueChart";
import { useToast } from "@/hooks/use-toast";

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

export default function Reports() {
  const { toast } = useToast();

  const handleExport = (reportType: string) => {
    toast({
      title: "Export Started",
      description: `Exporting ${reportType} report`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground mt-1">Comprehensive financial and operational reports</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="funding" data-testid="tab-funding">Funding Reports</TabsTrigger>
          <TabsTrigger value="expense" data-testid="tab-expense">Expense Reports</TabsTrigger>
          <TabsTrigger value="profit" data-testid="tab-profit">Profit/Loss</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardMetricCard
              title="Total Revenue"
              value="2,450,000"
              icon={<DollarSign className="w-5 h-5" />}
              trend={{ value: 12.5, isPositive: true }}
            />
            <DashboardMetricCard
              title="Total Expenses"
              value="1,830,000"
              icon={<TrendingUp className="w-5 h-5" />}
              trend={{ value: 8.3, isPositive: true }}
            />
            <DashboardMetricCard
              title="Net Profit"
              value="620,000"
              icon={<TrendingUp className="w-5 h-5" />}
              trend={{ value: 25.7, isPositive: true }}
            />
            <DashboardMetricCard
              title="Transactions"
              value="15,432"
              icon={<Receipt className="w-5 h-5" />}
              prefix=""
            />
          </div>

          <RevenueChart data={revenueData} onPeriodChange={(period) => console.log('Period:', period)} />
        </TabsContent>

        <TabsContent value="funding">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Funding Report</CardTitle>
                <Button onClick={() => handleExport('funding')} variant="outline" data-testid="button-export-funding">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Detailed funding reports will be displayed here</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="expense">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Expense Report</CardTitle>
                <Button onClick={() => handleExport('expense')} variant="outline" data-testid="button-export-expense">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Detailed expense reports will be displayed here</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profit">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Profit/Loss Statement</CardTitle>
                <Button onClick={() => handleExport('profit-loss')} variant="outline" data-testid="button-export-profit">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Profit and loss statements will be displayed here</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
