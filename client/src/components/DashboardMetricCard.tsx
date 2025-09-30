import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface DashboardMetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  prefix?: string;
}

export default function DashboardMetricCard({ title, value, icon, trend, prefix = "₦" }: DashboardMetricCardProps) {
  return (
    <Card data-testid={`card-metric-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">{title}</span>
          <div className="text-muted-foreground">{icon}</div>
        </div>
        <div className="space-y-2">
          <div className="text-2xl font-mono font-semibold text-foreground" data-testid={`text-value-${title.toLowerCase().replace(/\s+/g, '-')}`}>
            {prefix}{value}
          </div>
          {trend && (
            <div className="flex items-center gap-1">
              {trend.isPositive ? (
                <ArrowUpRight className="w-4 h-4 text-chart-2" />
              ) : (
                <ArrowDownRight className="w-4 h-4 text-chart-4" />
              )}
              <span className={`text-xs font-medium ${trend.isPositive ? 'text-chart-2' : 'text-chart-4'}`}>
                {trend.value}% from last month
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
