import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="py-32 flex items-center justify-center min-h-[60vh]">
      <Container className="text-center space-y-6 max-w-md">
        <h1 className="text-7xl font-extrabold text-brand-500 dark:text-brand-400">404</h1>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          The requested route does not exist or has been relocated within the platform.
        </p>
        <Button variant="primary" asChild>
          <Link href="/">Return to Home</Link>
        </Button>
      </Container>
    </div>
  );
}
