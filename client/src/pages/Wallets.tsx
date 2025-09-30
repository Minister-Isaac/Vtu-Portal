import WalletFundingTable from "@/components/WalletFundingTable";
import { mockFundings } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";

export default function Wallets() {
  const { toast } = useToast();

  const handleApprove = (fundingId: string) => {
    toast({
      title: "Funding Approved",
      description: `Wallet funding ${fundingId} has been approved`,
    });
  };

  const handleReject = (fundingId: string) => {
    toast({
      title: "Funding Rejected",
      description: `Wallet funding ${fundingId} has been rejected`,
      variant: "destructive",
    });
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Funding data is being exported",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Wallet & Payment Management</h1>
        <p className="text-muted-foreground mt-1">Monitor and approve wallet fundings</p>
      </div>

      <WalletFundingTable
        fundings={mockFundings}
        onApprove={handleApprove}
        onReject={handleReject}
        onExport={handleExport}
      />
    </div>
  );
}
