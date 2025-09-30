import SupportTicketTable from "@/components/SupportTicketTable";
import { mockTickets } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Send } from "lucide-react";

export default function Support() {
  const { toast } = useToast();

  const handleViewTicket = (ticketId: string) => {
    toast({
      title: "View Ticket",
      description: `Opening ticket ${ticketId}`,
    });
  };

  const handleReplyTicket = (ticketId: string) => {
    toast({
      title: "Reply to Ticket",
      description: `Replying to ticket ${ticketId}`,
    });
  };

  const handleBroadcast = () => {
    toast({
      title: "Broadcast Sent",
      description: "Notification sent to all users",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Support & Notifications</h1>
        <p className="text-muted-foreground mt-1">Manage customer tickets and send notifications</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Broadcast Notification</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button onClick={handleBroadcast} data-testid="button-broadcast">
              <Send className="w-4 h-4 mr-2" />
              Send Broadcast to All Users
            </Button>
          </div>
        </CardContent>
      </Card>

      <SupportTicketTable
        tickets={mockTickets}
        onViewTicket={handleViewTicket}
        onReplyTicket={handleReplyTicket}
      />
    </div>
  );
}
