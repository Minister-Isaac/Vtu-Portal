import WalletFundingTable from '../WalletFundingTable';
import { mockFundings } from '@/lib/mock-data';

export default function WalletFundingTableExample() {
  return (
    <div className="p-6 bg-background">
      <WalletFundingTable
        fundings={mockFundings}
        onApprove={(id) => console.log('Approve funding:', id)}
        onReject={(id) => console.log('Reject funding:', id)}
        onExport={() => console.log('Export fundings')}
      />
    </div>
  );
}
