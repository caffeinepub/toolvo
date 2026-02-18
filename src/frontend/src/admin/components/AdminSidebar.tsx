import { useNavigate, useLocation } from '@tanstack/react-router';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Package, Warehouse, FolderTree, FileText, ShoppingCart, Settings } from 'lucide-react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: Package, label: 'Products', path: '/admin/products' },
  { icon: Warehouse, label: 'Inventory', path: '/admin/inventory' },
  { icon: FolderTree, label: 'Categories', path: '/admin/categories' },
  { icon: FileText, label: 'Blog Posts', path: '/admin/blogs' },
  { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
  { icon: Settings, label: 'Site Settings', path: '/admin/settings' },
];

export default function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="w-64 border-r bg-card h-[calc(100vh-73px)] fixed left-0 top-[73px]">
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate({ to: item.path })}
              className={cn(
                'w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
