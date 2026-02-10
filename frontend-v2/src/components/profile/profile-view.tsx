'use client';

import { useEffect } from 'react';
import { useProfileStore } from '@/stores/profile-store';
import { useUIStore } from '@/stores/ui-store';
import { api } from '@/lib/api';
import { Avatar } from './avatar';
import { NameBio } from './name-bio';
import { WidgetGrid } from './widget-grid';
import { AddWidgetPanel } from './add-widget-panel';
import { WidgetRenderer } from '@/components/widgets/widget-renderer';
import type { ProfileResponse } from '@/types/api';

interface ProfileViewProps {
  initialData: ProfileResponse;
  username: string;
}

export function ProfileView({ initialData, username }: ProfileViewProps) {
  const setProfile = useProfileStore((s) => s.setProfile);
  const widgets = useProfileStore((s) => s.widgets);
  const theme = useProfileStore((s) => s.theme);
  const isSameUser = useUIStore((s) => s.isSameUser);
  const setSameUser = useUIStore((s) => s.setSameUser);

  // Hydrate stores on mount
  useEffect(() => {
    const profile = initialData.profile;
    setProfile({
      name: profile.displayName,
      bio: profile.bio,
      avatar: profile.avatar,
      theme: profile.theme,
      widgets: profile.profiles,
    });
    setSameUser(initialData.isSameUser);
  }, [initialData, setProfile, setSameUser]);

  // Client-side auth check (re-fetch to get isSameUser with JWT)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await api.get<ProfileResponse>(`/profile/${username}`);
        const { profile, isSameUser: same } = res.data;
        setProfile({
          name: profile.displayName,
          bio: profile.bio,
          avatar: profile.avatar,
          theme: profile.theme,
          widgets: profile.profiles,
        });
        setSameUser(same);
      } catch {
        // Use SSR data as fallback
      }
    };
    checkAuth();
  }, [username, setProfile, setSameUser]);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="max-w-[820px] mx-auto px-4 py-8">
        {/* Profile header */}
        <div className="flex items-start gap-6 mb-8">
          <Avatar username={username} />
          <NameBio username={username} />
        </div>

        {/* Widget grid — sortable for owner, static for visitors */}
        {isSameUser ? (
          <WidgetGrid username={username} />
        ) : (
          <div className="flex gap-6 xl:gap-[39px] flex-wrap">
            {widgets.map((widget) => (
              <WidgetRenderer
                key={widget.id || widget._id}
                widget={widget}
                username={username}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fixed bottom toolbar for owner */}
      <AddWidgetPanel username={username} />
    </div>
  );
}
