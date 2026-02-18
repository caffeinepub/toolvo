import { useState, useEffect } from 'react';
import { useSiteSettings, useUpdateSiteSettings, useAdminChangePassword } from '../../hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, Lock } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import type { SiteSettings } from '../../backend';

export default function AdminSiteSettingsPage() {
  const { data: settings } = useSiteSettings();
  const updateSettings = useUpdateSiteSettings();
  const changePassword = useAdminChangePassword();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    font: 'Inter',
    primaryColor: '0.55 0.18 35',
    secondaryColor: '0.45 0.15 280',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    if (settings) {
      setFormData({
        font: settings.font || 'Inter',
        primaryColor: settings.primaryColor || '0.55 0.18 35',
        secondaryColor: settings.secondaryColor || '0.45 0.15 280',
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newSettings: SiteSettings = {
      font: formData.font,
      primaryColor: formData.primaryColor,
      secondaryColor: formData.secondaryColor,
    };

    await updateSettings.mutateAsync(newSettings);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');

    // Validation
    if (!passwordData.currentPassword) {
      setPasswordError('Please enter your current password');
      return;
    }

    if (!passwordData.newPassword) {
      setPasswordError('Please enter a new password');
      return;
    }

    if (passwordData.newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    if (passwordData.currentPassword === passwordData.newPassword) {
      setPasswordError('New password must be different from current password');
      return;
    }

    try {
      await changePassword.mutateAsync({
        oldPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      // Clear form
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });

      // Navigate to login after successful password change
      setTimeout(() => {
        navigate({ to: '/admin/login' });
      }, 1500);
    } catch (error) {
      // Error is already handled by the mutation
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Site Settings</h1>
        <p className="text-muted-foreground">Customize your site's appearance and security</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <CardTitle>Theme Settings</CardTitle>
            <CardDescription>Customize colors and fonts for your storefront</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="font">Font Family</Label>
              <Input
                id="font"
                value={formData.font}
                onChange={(e) => setFormData({ ...formData, font: e.target.value })}
                placeholder="Inter, Roboto, etc."
              />
              <p className="text-sm text-muted-foreground mt-1">
                Enter a Google Fonts family name
              </p>
            </div>

            <div>
              <Label htmlFor="primaryColor">Primary Color (OKLCH)</Label>
              <Input
                id="primaryColor"
                value={formData.primaryColor}
                onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                placeholder="0.55 0.18 35"
              />
              <p className="text-sm text-muted-foreground mt-1">
                Format: L C H (e.g., 0.55 0.18 35)
              </p>
            </div>

            <div>
              <Label htmlFor="secondaryColor">Secondary Color (OKLCH)</Label>
              <Input
                id="secondaryColor"
                value={formData.secondaryColor}
                onChange={(e) => setFormData({ ...formData, secondaryColor: e.target.value })}
                placeholder="0.45 0.15 280"
              />
              <p className="text-sm text-muted-foreground mt-1">
                Format: L C H (e.g., 0.45 0.15 280)
              </p>
            </div>

            <Button type="submit" disabled={updateSettings.isPending}>
              {updateSettings.isPending ? 'Saving...' : 'Save Settings'}
            </Button>
          </CardContent>
        </Card>
      </form>

      <Separator className="my-8" />

      <form onSubmit={handlePasswordChange}>
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Lock className="h-5 w-5 text-muted-foreground" />
              <CardTitle>Change Admin Password</CardTitle>
            </div>
            <CardDescription>
              Update your admin password. You will be logged out after changing your password.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                placeholder="Enter current password"
                disabled={changePassword.isPending}
                autoComplete="current-password"
              />
            </div>

            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                placeholder="Enter new password (min. 8 characters)"
                disabled={changePassword.isPending}
                autoComplete="new-password"
              />
            </div>

            <div>
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                placeholder="Confirm new password"
                disabled={changePassword.isPending}
                autoComplete="new-password"
              />
            </div>

            {passwordError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{passwordError}</AlertDescription>
              </Alert>
            )}

            <Button type="submit" disabled={changePassword.isPending} variant="secondary">
              {changePassword.isPending ? 'Changing Password...' : 'Change Password'}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
