import { useState } from "react";
import UserManagementTable from "@/components/UserManagementTable";
import { mockUsers } from "@/lib/mock-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function Users() {
  const [showAddDialog, setShowAddDialog] = useState(false);
  const { toast } = useToast();

  const handleAddUser = () => {
    setShowAddDialog(true);
  };

  const handleViewUser = (userId: string) => {
    toast({
      title: "View User",
      description: `Opening details for user ${userId}`,
    });
  };

  const handleEditUser = (userId: string) => {
    toast({
      title: "Edit User",
      description: `Editing user ${userId}`,
    });
  };

  const handleSuspendUser = (userId: string) => {
    toast({
      title: "Suspend User",
      description: `User ${userId} has been suspended`,
      variant: "destructive",
    });
  };

  const handleDeleteUser = (userId: string) => {
    toast({
      title: "Delete User",
      description: `User ${userId} has been deleted`,
      variant: "destructive",
    });
  };

  const handleSubmitNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "User Created",
      description: "New user has been added successfully",
    });
    setShowAddDialog(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">User Management</h1>
        <p className="text-muted-foreground mt-1">Manage all users, roles, and wallets</p>
      </div>

      <UserManagementTable
        users={mockUsers}
        onAddUser={handleAddUser}
        onViewUser={handleViewUser}
        onEditUser={handleEditUser}
        onSuspendUser={handleSuspendUser}
        onDeleteUser={handleDeleteUser}
      />

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
            <DialogDescription>Create a new user account manually</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitNewUser} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required data-testid="input-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="john@example.com" required data-testid="input-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="08012345678" required data-testid="input-phone" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">User Role</Label>
              <Select defaultValue="normal">
                <SelectTrigger id="role" data-testid="select-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="normal">Normal User</SelectItem>
                  <SelectItem value="reseller">Reseller</SelectItem>
                  <SelectItem value="api">API User</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="initialBalance">Initial Wallet Balance</Label>
              <Input id="initialBalance" type="number" placeholder="0" data-testid="input-balance" />
            </div>
            <div className="flex gap-2">
              <Button type="submit" className="flex-1" data-testid="button-submit">Create User</Button>
              <Button type="button" variant="outline" onClick={() => setShowAddDialog(false)} data-testid="button-cancel">
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
