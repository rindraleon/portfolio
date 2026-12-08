import { ArrowUpRight, Check, ExternalLink, Github, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { normalizeMediaUrl } from '@/lib/utils';
import type { Project } from '@/types';

export function ProjectCard({
  project,
  index = 0,
}: Readonly<{ project: Project; index?: number }>) {
  const cover = normalizeMediaUrl(project.coverImageUrl);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.3) }}
      className="card-surface group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      <Link
        to={`/projets/${project.slug}`}
        className="relative block aspect-[16/9] overflow-hidden bg-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
      >
        {cover ? (
          <img
            src={cover}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover saturate-[0.78] transition-all duration-500 group-hover:scale-105 group-hover:saturate-100"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-950/60 to-zinc-950 font-display text-2xl font-bold text-emerald-400/50"
          >
            {project.title}
          </div>
        )}
        <div className="project-card-fade absolute inset-0" />

        <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
          {project.category && <Badge variant="overlay">{project.category.name}</Badge>}
          {project.featured && (
            <Badge variant="featured">
              <Star className="size-3 fill-emerald-400 text-emerald-400" />À la une
            </Badge>
          )}
        </div>

        <span
          aria-hidden="true"
          className="absolute right-3.5 bottom-3.5 grid size-9 scale-90 place-items-center rounded-full bg-emerald-500 text-zinc-950 opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-3.5 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <Link to={`/projets/${project.slug}`} className="group/title">
            <h3 className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover/title:text-emerald-400 sm:text-2xl">
              {project.title}
            </h3>
          </Link>
          <span className="shrink-0 font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-400 uppercase">
          {project.role}
        </p>

        <p className="line-clamp-3 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        {project.features && project.features.length > 0 && (
          <ul className="space-y-1.5 pt-1">
            {project.features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-zinc-300">
                <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 5).map((tech) => (
              <Badge key={tech.id} className="normal-case">
                {tech.name}
              </Badge>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <Link
            to={`/projets/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Étude de cas
            <ArrowUpRight className="size-3.5" />
          </Link>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                <Github className="size-3.5" />
                Code
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-emerald-400"
              >
                <ExternalLink className="size-3.5" />
                Démo
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
