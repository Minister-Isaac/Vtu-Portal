import SupportTicketTable from '../SupportTicketTable';
import { mockTickets } from '@/lib/mock-data';

export default function SupportTicketTableExample() {
  return (
    <div className="p-6 bg-background">
      <SupportTicketTable
        tickets={mockTickets}
        onViewTicket={(id) => console.log('View ticket:', id)}
        onReplyTicket={(id) => console.log('Reply to ticket:', id)}
      />
    </div>
  );
}
