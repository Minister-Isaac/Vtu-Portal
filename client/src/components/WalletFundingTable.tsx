import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CheckCircle, XCircle, Download } from "lucide-react";
import type { WalletFunding } from "@/lib/mock-data";

interface WalletFundingTableProps {
  fundings: WalletFunding[];
  onApprove: (fundingId: string) => void;
  onReject: (fundingId: string) => void;
  onExport: () => void;
}

export default function WalletFundingTable({ fundings, onApprove, onReject, onExport }: WalletFundingTableProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-chart-2 text-white">Approved</Badge>;
      case "pending":
        return <Badge className="bg-chart-3 text-white">Pending</Badge>;
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMethodBadge = (method: string) => {
    return <Badge variant="outline" className="capitalize">{method}</Badge>;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <CardTitle>Wallet Funding Management</CardTitle>
          <Button onClick={onExport} variant="outline" data-testid="button-export-fundings">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Funding ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {fundings.map((funding) => (
                <TableRow key={funding.id} data-testid={`row-funding-${funding.id}`}>
                  <TableCell className="font-mono text-sm">{funding.id}</TableCell>
                  <TableCell>{funding.userName}</TableCell>
                  <TableCell className="text-right font-mono font-semibold">
                    ₦{funding.amount.toLocaleString()}
                  </TableCell>
                  <TableCell>{getMethodBadge(funding.method)}</TableCell>
                  <TableCell>{getStatusBadge(funding.status)}</TableCell>
                  <TableCell className="text-muted-foreground text-sm">{funding.date}</TableCell>
                  <TableCell className="text-right">
                    {funding.status === "pending" && (
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => onApprove(funding.id)}
                          data-testid={`button-approve-${funding.id}`}
                        >
                          <CheckCircle className="w-4 h-4 text-chart-2" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => onReject(funding.id)}
                          data-testid={`button-reject-${funding.id}`}
                        >
                          <XCircle className="w-4 h-4 text-chart-4" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
