import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, RefreshCw } from "lucide-react";
import type { ServicePrice } from "@/lib/mock-data";

interface ServicePricingTableProps {
  prices: ServicePrice[];
  onEditPrice: (priceId: string) => void;
  onSyncPrices: () => void;
}

export default function ServicePricingTable({ prices, onEditPrice, onSyncPrices }: ServicePricingTableProps) {
  const services = ["airtime", "data", "tv", "electricity", "others"];

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle>Service Pricing Management</CardTitle>
          <Button onClick={onSyncPrices} variant="outline" data-testid="button-sync-prices">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync API Prices
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="airtime" className="space-y-4">
          <TabsList className="flex-wrap h-auto">
            {services.map((service) => (
              <TabsTrigger key={service} value={service} className="capitalize" data-testid={`tab-${service}`}>
                {service}
              </TabsTrigger>
            ))}
          </TabsList>

          {services.map((service) => {
            const servicePrices = prices.filter((p) => p.service === service);
            return (
              <TabsContent key={service} value={service}>
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Plan/Package</TableHead>
                        <TableHead className="text-right">API Price</TableHead>
                        <TableHead className="text-right">Normal User</TableHead>
                        <TableHead className="text-right">Reseller</TableHead>
                        <TableHead className="text-right">API User</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {servicePrices.map((price) => (
                        <TableRow key={price.id} data-testid={`row-price-${price.id}`}>
                          <TableCell className="font-medium">{price.plan}</TableCell>
                          <TableCell className="text-right font-mono text-muted-foreground">
                            ₦{price.apiPrice.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ₦{price.normalPrice.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ₦{price.resellerPrice.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right font-mono">
                            ₦{price.apiUserPrice.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => onEditPrice(price.id)}
                              data-testid={`button-edit-${price.id}`}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </CardContent>
    </Card>
  );
}
