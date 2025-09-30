import TransactionTable from "@/components/TransactionTable";
import { mockTransactions } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function Transactions() {
  const { toast } = useToast();

  const handleRetry = (transactionId: string) => {
    toast({
      title: "Transaction Retried",
      description: `Retrying transaction ${transactionId}`,
    });
  };

  const handleApprove = (transactionId: string) => {
    toast({
      title: "Transaction Approved",
      description: `Transaction ${transactionId} has been approved`,
    });
  };

  const handleReject = (transactionId: string) => {
    toast({
      title: "Transaction Rejected",
      description: `Transaction ${transactionId} has been rejected`,
      variant: "destructive",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Transaction data is being exported",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Transaction Management</h1>
        <p className="text-muted-foreground mt-1">View and manage all transactions</p>
      </div>

      <TransactionTable
        transactions={mockTransactions}
        onRetry={handleRetry}
        onApprove={handleApprove}
        onReject={handleReject}
        onExport={handleExport}
      />
    </div>
  );
}
