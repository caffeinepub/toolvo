import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useActor } from '../hooks/useActor';
import { useQuery } from '@tanstack/react-query';
import type { SiteSettings } from '../backend';

interface ThemeContextType {
  settings: SiteSettings | null;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType>({ settings: null, isLoading: true });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { actor, isFetching: actorFetching } = useActor();
  const [appliedSettings, setAppliedSettings] = useState<SiteSettings | null>(null);

  const { data: settings, isLoading } = useQuery<SiteSettings | null>({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSiteSettings();
    },
    enabled: !!actor && !actorFetching,
  });

  useEffect(() => {
    if (settings) {
      const root = document.documentElement;
      
      if (settings.primaryColor) {
        root.style.setProperty('--primary', settings.primaryColor);
      }
      
      if (settings.secondaryColor) {
        root.style.setProperty('--secondary', settings.secondaryColor);
      }
      
      if (settings.font && settings.font !== 'Arial') {
        const link = document.createElement('link');
        link.href = `https://fonts.googleapis.com/css2?family=${settings.font.replace(' ', '+')}:wght@400;500;600;700&display=swap`;
        link.rel = 'stylesheet';
        document.head.appendChild(link);
        root.style.setProperty('--font-family', `'${settings.font}', sans-serif`);
      }
      
      setAppliedSettings(settings);
    }
  }, [settings]);

  return (
    <ThemeContext.Provider value={{ settings: appliedSettings, isLoading: isLoading || actorFetching }}>
      {children}
    </ThemeContext.Provider>
  );
}
