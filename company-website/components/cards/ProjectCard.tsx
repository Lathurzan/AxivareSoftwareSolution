import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@axivare/shared';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden group">
      <div className="relative h-48 w-full overflow-hidden rounded-t-lg bg-slate-200 dark:bg-slate-800">
        <Image
          src={project.coverImage || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="brand">{project.category.replace('_', ' ')}</Badge>
        </div>
      </div>

      <CardHeader className="pt-4">
        <CardTitle className="group-hover:text-brand-400 transition-colors flex items-center justify-between">
          <span>{project.title}</span>
          <ArrowUpRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-opacity text-brand-400" />
        </CardTitle>
        <CardDescription>{project.subtitle}</CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">{project.description}</p>
      </CardContent>

      <CardFooter>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <Badge key={tech} variant="slate" className="text-[10px]">
              {tech}
            </Badge>
          ))}
        </div>
        <Link href={`/projects/${project.slug}`} className="text-xs font-semibold text-brand-400 hover:underline">
          View Case Study
        </Link>
      </CardFooter>
    </Card>
  );
}
