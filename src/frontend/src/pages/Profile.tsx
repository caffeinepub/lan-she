import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useGetCallerUserProfile';
import { useQueryClient } from '@tanstack/react-query';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';

export default function Profile() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const queryClient = useQueryClient();

  const [name, setName] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    navigate({ to: '/' });
    return null;
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-2xl animate-pulse space-y-4">
          <div className="h-8 w-48 rounded bg-muted" />
          <div className="h-64 rounded-lg bg-muted" />
        </div>
      </div>
    );
  }

  const handleEdit = () => {
    setName(userProfile?.name || '');
    setIsEditing(true);
  };

  const handleSave = async () => {
    if (!name.trim() || !userProfile) return;

    setIsSaving(true);
    try {
      await saveProfile({
        ...userProfile,
        name: name.trim(),
      });
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setName('');
    setIsEditing(false);
  };

  return (
    <div className="container mx-auto px-4 py-20 lg:px-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 font-serif text-3xl font-light tracking-wide">Your Profile</h1>

        <Card>
          <CardHeader>
            <CardTitle className="font-serif tracking-wide">Account Information</CardTitle>
            <CardDescription>Manage your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Principal ID</Label>
              <p className="break-all rounded-md bg-muted p-3 font-mono text-sm">
                {identity?.getPrincipal().toString()}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              {isEditing ? (
                <div className="space-y-4">
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                  />
                  <div className="flex gap-2">
                    <Button onClick={handleSave} disabled={!name.trim() || isSaving}>
                      {isSaving ? 'Saving...' : 'Save'}
                    </Button>
                    <Button variant="outline" onClick={handleCancel} disabled={isSaving}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-between">
                  <p className="text-lg">{userProfile?.name}</p>
                  <Button variant="outline" size="sm" onClick={handleEdit}>
                    Edit
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
