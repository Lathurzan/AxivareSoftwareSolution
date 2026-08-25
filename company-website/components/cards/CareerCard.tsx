import Link from 'next/link';
import { MapPin, Briefcase } from 'lucide-react';
import { Career } from '@axivare/shared';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

export function CareerCard({ career }: { career: Career }) {
  return (
    <Card className="flex flex-col h-full hover:border-slate-700">
      <CardHeader>
        <div className="flex items-center justify-between gap-2 mb-2">
          <Badge variant="brand">{career.department}</Badge>
          <Badge variant="slate">{career.employmentType.replace('_', ' ')}</Badge>
        </div>
        <CardTitle className="text-xl">{career.title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">{career.description}</p>
        <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-brand-400" /> {career.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5 text-brand-400" /> {career.experienceLevel}
          </span>
        </div>
      </CardContent>

      <CardFooter>
        <Button variant="outline" size="sm" className="w-full" asChild>
          <Link href={`/careers/${career.slug}`}>Apply Now</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
