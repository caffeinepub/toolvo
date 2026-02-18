import { useSiteSettings } from '../../hooks/useQueries';

export default function SiteLogo() {
  const { data: settings } = useSiteSettings();

  if (settings?.logo) {
    return (
      <img
        src={settings.logo.getDirectURL()}
        alt="Toolvo"
        className="h-8 w-auto"
      />
    );
  }

  return (
    <img
      src="/assets/generated/toolvo-logo.dim_512x192.png"
      alt="Toolvo"
      className="h-8 w-auto"
    />
  );
}
