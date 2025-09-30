import TransactionTable from '../TransactionTable';
import { mockTransactions } from '@/lib/mock-data';

export default function TransactionTableExample() {
  return (
    <div className="p-6 bg-background">
      <TransactionTable
        transactions={mockTransactions}
        onRetry={(id) => console.log('Retry transaction:', id)}
        onApprove={(id) => console.log('Approve transaction:', id)}
        onReject={(id) => console.log('Reject transaction:', id)}
        onExport={() => console.log('Export transactions')}
      />
    </div>
  );
}
