import ServicePricingTable from "@/components/ServicePricingTable";
import { mockServicePrices } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function Pricing() {
  const { toast } = useToast();

  const handleEditPrice = (priceId: string) => {
    toast({
      title: "Edit Price",
      description: `Editing pricing for ${priceId}`,
    });
  };

  const handleSyncPrices = () => {
    toast({
      title: "Syncing Prices",
      description: "Fetching latest prices from API providers",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Service Pricing Management</h1>
        <p className="text-muted-foreground mt-1">Manage pricing for all services and user tiers</p>
      </div>

      <ServicePricingTable
        prices={mockServicePrices}
        onEditPrice={handleEditPrice}
        onSyncPrices={handleSyncPrices}
      />
    </div>
  );
}
