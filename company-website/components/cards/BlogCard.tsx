import Link from 'next/link';
import Image from 'next/image';
import { Clock } from 'lucide-react';
import { Blog } from '@axivare/shared';
import { formatDate } from '@/lib/helpers';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export function BlogCard({ blog }: { blog: Blog }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden group">
      <div className="relative h-44 w-full overflow-hidden rounded-t-lg bg-slate-200 dark:bg-slate-800">
        <Image
          src={blog.coverImage || 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop'}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <Badge variant="brand">{blog.category}</Badge>
        </div>
      </div>

      <CardHeader className="pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span>{formatDate(blog.publishedAt)}</span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {blog.readTimeMinutes} min read
          </span>
        </div>
        <CardTitle className="group-hover:text-brand-400 transition-colors line-clamp-2 text-lg">
          {blog.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <CardDescription className="line-clamp-3 text-xs">{blog.excerpt}</CardDescription>
      </CardContent>

      <CardFooter className="pt-2">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-brand-500/20 text-brand-400 flex items-center justify-center font-bold text-xs">
            {blog.author.name.charAt(0)}
          </div>
          <span className="text-xs text-slate-700 dark:text-slate-300 font-medium">{blog.author.name}</span>
        </div>
        <Link href={`/blog/${blog.slug}`} className="text-xs font-semibold text-brand-400 hover:underline">
          Read Article
        </Link>
      </CardFooter>
    </Card>
  );
}
