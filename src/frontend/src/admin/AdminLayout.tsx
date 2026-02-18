import { Outlet } from '@tanstack/react-router';
import AdminTopBar from './components/AdminTopBar';
import AdminSidebar from './components/AdminSidebar';

export default function AdminLayout() {
  const isLoginPage = window.location.pathname === '/admin/login';

  if (isLoginPage) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background">
      <AdminTopBar />
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-6 ml-64">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
