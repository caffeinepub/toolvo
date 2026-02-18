import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LogOut, Settings, User } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useAdminLogout } from '../../hooks/useQueries';

export default function AdminTopBar() {
  const navigate = useNavigate();
  const adminLogout = useAdminLogout();

  const handleLogout = async () => {
    try {
      await adminLogout.mutateAsync();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      navigate({ to: '/admin/login' });
    }
  };

  return (
    <header className="border-b bg-card sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold">Toolvo Admin</h1>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => navigate({ to: '/admin/settings' })}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleLogout} disabled={adminLogout.isPending}>
              <LogOut className="mr-2 h-4 w-4" />
              {adminLogout.isPending ? 'Logging out...' : 'Logout'}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
