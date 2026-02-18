export const defaultTheme = {
  primaryColor: '0.55 0.18 35',
  secondaryColor: '0.45 0.15 280',
  accentColor: '0.65 0.20 120',
  backgroundColor: '1 0 0',
  foregroundColor: '0.145 0 0',
  font: 'Inter',
};

export function applyThemeColors(primary?: string, secondary?: string) {
  const root = document.documentElement;
  
  if (primary) {
    root.style.setProperty('--primary', primary);
  }
  
  if (secondary) {
    root.style.setProperty('--secondary', secondary);
  }
}
