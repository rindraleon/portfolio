import { BookOpen, Code2, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button-variants';
import { normalizeMediaUrl } from '@/lib/utils';
import type { Project } from '@/types';

export function ProjectDetailHeader({ project }: Readonly<{ project: Project }>) {
  const cover = normalizeMediaUrl(project.coverImageUrl);

  return (
    <>
      <header className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          {project.category && <Badge variant="emerald">{project.category.name}</Badge>}
          <span className="font-mono text-xs text-zinc-400">{project.year}</span>
          {project.client && (
            <span className="font-mono text-xs text-zinc-400">· Client : {project.client}</span>
          )}
        </div>

        <h1 className="break-words font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {project.title}
        </h1>

        <p className="font-mono text-xs font-semibold tracking-[0.16em] text-emerald-400 uppercase">
          {project.role}
        </p>

        <p className="max-w-3xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'default', size: 'default' })}
            >
              <ExternalLink className="size-4" />
              Voir la démo en ligne
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'default' })}
            >
              <Code2 className="size-4" />
              Code source GitHub
            </a>
          )}
          {project.docsUrl && (
            <a
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'default' })}
            >
              <BookOpen className="size-4" />
              Documentation
            </a>
          )}
        </div>
      </header>

      {cover && (
        <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-zinc-900">
          <img
            src={cover}
            alt={`Aperçu principal de ${project.title}`}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>
      )}
    </>
  );
}
