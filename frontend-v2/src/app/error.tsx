'use client';

import { Button } from '@/components/ui/button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-background text-foreground">
      <h1 className="text-5xl font-bold tracking-tight mb-2">Oops</h1>
      <p className="text-xl text-muted-foreground mb-8">
        Something went wrong.
      </p>
      <Button onClick={reset}>Try Again</Button>
    </div>
  );
}
