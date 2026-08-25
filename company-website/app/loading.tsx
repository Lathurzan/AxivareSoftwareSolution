import { Container } from '@/components/ui/Container';

export default function Loading() {
  return (
    <div className="py-32 flex items-center justify-center min-h-[60vh]">
      <Container className="text-center space-y-4">
        <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
        <p className="text-sm font-semibold text-slate-400">Loading Enterprise Platform...</p>
      </Container>
    </div>
  );
}
