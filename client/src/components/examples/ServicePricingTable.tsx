import ServicePricingTable from '../ServicePricingTable';
import { mockServicePrices } from '@/lib/mock-data';

export default function ServicePricingTableExample() {
  return (
    <div className="p-6 bg-background">
      <ServicePricingTable
        prices={mockServicePrices}
        onEditPrice={(id) => console.log('Edit price:', id)}
        onSyncPrices={() => console.log('Sync API prices')}
      />
    </div>
  );
}
