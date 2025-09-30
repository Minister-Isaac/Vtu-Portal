import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import ThemeToggle from "@/components/ThemeToggle";
import LoginPage from "@/components/LoginPage";
import Dashboard from "@/pages/Dashboard";
import Users from "@/pages/Users";
import Transactions from "@/pages/Transactions";
import Wallets from "@/pages/Wallets";
import Pricing from "@/pages/Pricing";
import Reports from "@/pages/Reports";
import Support from "@/pages/Support";
import Settings from "@/pages/Settings";
import NotFound from "@/pages/not-found";

function AdminLayout({ children }: { children: React.ReactNode }) {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    window.location.href = '/';
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar onLogout={handleLogout} />
        <SidebarInset className="flex flex-col flex-1">
          <header className="flex items-center justify-between p-4 border-b sticky top-0 bg-background z-50">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-auto p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/dashboard">
        <AdminLayout>
          <Dashboard />
        </AdminLayout>
      </Route>
      <Route path="/users">
        <AdminLayout>
          <Users />
        </AdminLayout>
      </Route>
      <Route path="/transactions">
        <AdminLayout>
          <Transactions />
        </AdminLayout>
      </Route>
      <Route path="/wallets">
        <AdminLayout>
          <Wallets />
        </AdminLayout>
      </Route>
      <Route path="/pricing">
        <AdminLayout>
          <Pricing />
        </AdminLayout>
      </Route>
      <Route path="/reports">
        <AdminLayout>
          <Reports />
        </AdminLayout>
      </Route>
      <Route path="/support">
        <AdminLayout>
          <Support />
        </AdminLayout>
      </Route>
      <Route path="/settings">
        <AdminLayout>
          <Settings />
        </AdminLayout>
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function LoginPageWrapper() {
  const handleLogin = (username: string, password: string, twoFactorCode?: string) => {
    console.log('Login attempt:', { username, twoFactorCode });
    window.location.href = '/dashboard';
  };

  return <LoginPage onLogin={handleLogin} />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Switch>
          <Route path="/" component={LoginPageWrapper} />
          <Route path="/:rest*">
            <Router />
          </Route>
        </Switch>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
