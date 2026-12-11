import { useState, useEffect } from 'react';
import { useAdminStore } from '../services/adminStore';
import { AdminLogin } from './admin/AdminLogin';
import { AdminSidebar, AdminTab } from './admin/AdminSidebar';
import { AdminHeader } from './admin/AdminHeader';
import { DashboardTab } from './admin/DashboardTab';
import { GalleryTab } from './admin/GalleryTab';
import { DocumentsTab } from './admin/DocumentsTab';
import { InquiriesTab } from './admin/InquiriesTab';
import { NoticesTab } from './admin/NoticesTab';
import { SettingsTab } from './admin/SettingsTab';

export function AdminPage() {
  const store = useAdminStore();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  useEffect(() => {
    setIsAuthenticated(store.isAuthenticated());
  }, [store]);

  const handleLogout = () => {
    store.logout();
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onSuccess={() => setIsAuthenticated(true)} />;
  }

  const inquiries = store.getInquiries();
  const newLeadsCount = inquiries.filter((i) => i.status === 'new').length;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans selection:bg-amber-100 selection:text-navy-950">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        newInquiriesCount={newLeadsCount}
        onLogout={handleLogout}
      />

      {/* Main Administrative Workspace */}
      <div
        className={`flex-1 flex flex-col transition-all duration-300 ${
          sidebarCollapsed ? 'pl-20' : 'pl-72'
        }`}
      >
        <AdminHeader activeTab={activeTab} onLogout={handleLogout} />

        <main className="p-6 sm:p-8 flex-1 max-w-[1600px] w-full mx-auto">
          {activeTab === 'dashboard' && <DashboardTab onSelectTab={setActiveTab} />}
          {activeTab === 'gallery' && <GalleryTab />}
          {activeTab === 'documents' && <DocumentsTab />}
          {activeTab === 'inquiries' && <InquiriesTab />}
          {activeTab === 'notices' && <NoticesTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </main>

        <footer className="h-14 border-t border-slate-200/80 px-8 flex items-center justify-between text-xs text-slate-500 bg-white">
          <span>Sun Public School Management Console • Lake View Road, Chandkhuri, Durg</span>
          <span>CBSE Affiliation: 3330215 • Code: 15250</span>
        </footer>
      </div>
    </div>
  );
}

export default AdminPage;

