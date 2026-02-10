import type { Metadata } from 'next';
import { ProfileView } from '@/components/profile/profile-view';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ username: string }>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  try {
    const res = await fetch(`${API_URL}/profile/${username}`);
    if (!res.ok) return { title: username };
    const { profile } = await res.json();
    return {
      title: `${profile.displayName || username} | Bento Clone`,
      description: profile.bio || `Check out ${username}'s profile`,
      openGraph: {
        title: `${profile.displayName || username}'s Profile`,
        description: profile.bio || '',
        images: profile.avatar ? [profile.avatar] : [],
      },
    };
  } catch {
    return { title: username };
  }
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;

  let profileData;
  try {
    const res = await fetch(`${API_URL}/profile/${username}`, {
      cache: 'no-store',
    });
    if (!res.ok) notFound();
    profileData = await res.json();
  } catch {
    notFound();
  }

  return <ProfileView initialData={profileData} username={username} />;
}
