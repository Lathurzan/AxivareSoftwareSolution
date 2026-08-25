'use client';

import { useEffect } from 'react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Log error to monitoring platform
  }, [error]);

  return (
    <div className="py-32 flex items-center justify-center min-h-[60vh]">
      <Container className="text-center space-y-6 max-w-md">
        <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Application Error</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          An unexpected error occurred while loading this page. Our engineering team has been notified.
        </p>
        <Button variant="primary" onClick={() => reset()}>
          Try Again
        </Button>
      </Container>
    </div>
  );
}
