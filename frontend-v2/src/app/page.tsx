import { LandingPage } from '@/components/landing/landing-page';

interface RepoData {
  forks_count: number;
  stargazers_count: number;
}

async function getGitHubStats(): Promise<{ forks: number; stars: number }> {
  try {
    const res = await fetch(
      'https://api.github.com/repos/Balaganesh003/bento-clone',
      { next: { revalidate: 86400 } }
    );
    if (!res.ok) return { forks: 0, stars: 0 };
    const data: RepoData = await res.json();
    return { forks: data.forks_count, stars: data.stargazers_count };
  } catch {
    return { forks: 0, stars: 0 };
  }
}

export default async function Home() {
  const { forks, stars } = await getGitHubStats();
  return <LandingPage forks={forks} stars={stars} />;
}
