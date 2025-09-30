import AppSidebar from '../AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AppSidebarExample() {
  const style = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar onLogout={() => console.log('Logout clicked')} />
        <div className="flex-1 p-6 bg-background">
          <h1 className="text-2xl font-bold">Main Content Area</h1>
        </div>
      </div>
    </SidebarProvider>
  );
}
