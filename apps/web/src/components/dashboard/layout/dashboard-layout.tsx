import { ReactNode } from "react";

import DashboardSidebar from "./dashboard-sidebar";
import DashboardTopbar from "./dashboard-topbar";

type DashboardLayoutProps = {
  children: ReactNode;
};

const DashboardLayout = ({
  children,
}: DashboardLayoutProps) => {
  return (
    <div className="h-screen overflow-hidden bg-slate-950 text-white">
      <div className="flex h-full">
        {/* Sidebar */}
        <DashboardSidebar />

        {/* Main Area */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Topbar */}
          <DashboardTopbar />

          {/* Scrollable Content */}
          <main className="flex-1 overflow-y-auto p-6 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;