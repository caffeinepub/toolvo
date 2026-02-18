import { type ReactNode, useEffect } from 'react';
import { useActor } from '../hooks/useActor';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';
import { isAdminAuthenticated } from './AdminAuth';
import AdminAccessDeniedPage from './pages/AdminAccessDeniedPage';

interface AdminGuardProps {
  children: ReactNode;
}

export default function AdminGuard({ children }: AdminGuardProps) {
  const { actor, isFetching: actorFetching } = useActor();
  const navigate = useNavigate();
  const hasToken = isAdminAuthenticated();

  // Fast client-side check for token presence
  useEffect(() => {
    if (!hasToken && !actorFetching) {
      navigate({ to: '/admin/login' });
    }
  }, [hasToken, actorFetching, navigate]);

  const { data: isAdmin, isLoading, error } = useQuery<boolean>({
    queryKey: ['isAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch (err) {
        console.error('Admin check failed:', err);
        return false;
      }
    },
    enabled: !!actor && !actorFetching && hasToken,
    retry: false,
  });

  useEffect(() => {
    if (!actorFetching && !isLoading && hasToken && isAdmin === false) {
      navigate({ to: '/admin/login' });
    }
  }, [isAdmin, isLoading, actorFetching, hasToken, navigate]);

  if (!hasToken) {
    return null;
  }

  if (actorFetching || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  if (error || isAdmin === false) {
    return <AdminAccessDeniedPage />;
  }

  return <>{children}</>;
}
