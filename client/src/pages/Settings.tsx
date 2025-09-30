import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Database, Key, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Password Changed",
      description: "Your admin password has been updated successfully",
    });
  };

  const handleSaveApiSettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "API Settings Saved",
      description: "API integration settings have been updated",
    });
  };

  const handleBackup = () => {
    toast({
      title: "Backup Started",
      description: "Database backup is in progress",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Settings & Customization</h1>
        <p className="text-muted-foreground mt-1">Manage admin account and system settings</p>
      </div>

      <Tabs defaultValue="account" className="space-y-6">
        <TabsList>
          <TabsTrigger value="account" data-testid="tab-account">
            <Shield className="w-4 h-4 mr-2" />
            Account
          </TabsTrigger>
          <TabsTrigger value="api" data-testid="tab-api">
            <Key className="w-4 h-4 mr-2" />
            API Integrations
          </TabsTrigger>
          <TabsTrigger value="database" data-testid="tab-database">
            <Database className="w-4 h-4 mr-2" />
            Database
          </TabsTrigger>
          <TabsTrigger value="notifications" data-testid="tab-notifications">
            <Bell className="w-4 h-4 mr-2" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Change Admin Password</CardTitle>
              <CardDescription>Update your secure admin password</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label htmlFor="current">Current Password</Label>
                  <Input id="current" type="password" required data-testid="input-current-password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new">New Password</Label>
                  <Input id="new" type="password" required data-testid="input-new-password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">Confirm New Password</Label>
                  <Input id="confirm" type="password" required data-testid="input-confirm-password" />
                </div>
                <Button type="submit" data-testid="button-change-password">Change Password</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>Third-Party API Integrations</CardTitle>
              <CardDescription>Configure API providers for services</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveApiSettings} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium mb-3">Airtime & Data Provider</h3>
                    <div className="space-y-2">
                      <Label htmlFor="airtime-api">API Key</Label>
                      <Input id="airtime-api" placeholder="Enter API key" data-testid="input-airtime-api" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">TV Subscription Provider</h3>
                    <div className="space-y-2">
                      <Label htmlFor="tv-api">API Key</Label>
                      <Input id="tv-api" placeholder="Enter API key" data-testid="input-tv-api" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium mb-3">Electricity Provider</h3>
                    <div className="space-y-2">
                      <Label htmlFor="electricity-api">API Key</Label>
                      <Input id="electricity-api" placeholder="Enter API key" data-testid="input-electricity-api" />
                    </div>
                  </div>
                </div>

                <Button type="submit" data-testid="button-save-api">Save API Settings</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="database">
          <Card>
            <CardHeader>
              <CardTitle>Database Management</CardTitle>
              <CardDescription>Backup and restore your database</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Button onClick={handleBackup} data-testid="button-backup">
                  <Database className="w-4 h-4 mr-2" />
                  Backup Database
                </Button>
                <Button variant="outline" data-testid="button-restore">
                  Restore from Backup
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Last backup: September 29, 2025 at 11:45 PM
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how users receive notifications</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Notification preferences will be configured here</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
