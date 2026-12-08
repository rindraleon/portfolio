import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Category, Project, Technology } from '@/types';
import { ProjectCard } from './ProjectCard';

export function ProjectsExplorer({
  projects,
  categories,
  technologies,
  showSearch = true,
}: Readonly<{
  projects: Project[];
  categories: Category[];
  technologies: Technology[];
  showSearch?: boolean;
}>) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTech, setSelectedTech] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (selectedCategory !== 'all' && project.category?.slug !== selectedCategory) return false;
      if (selectedTech !== 'all' && !project.technologies.some((t) => t.slug === selectedTech)) {
        return false;
      }
      if (q) {
        const haystack = [
          project.title,
          project.shortDescription,
          project.role,
          project.client ?? '',
          ...project.technologies.map((t) => t.name),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });
  }, [projects, selectedCategory, selectedTech, query]);

  const hasFilters = selectedCategory !== 'all' || selectedTech !== 'all' || query.trim() !== '';

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#101214] p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Button
            size="sm"
            variant={selectedCategory === 'all' ? 'default' : 'secondary'}
            onClick={() => setSelectedCategory('all')}
          >
            Tous ({projects.length})
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.id}
              size="sm"
              variant={selectedCategory === cat.slug ? 'default' : 'secondary'}
              onClick={() => setSelectedCategory(cat.slug)}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        {showSearch && (
          <div className="flex flex-col gap-3 border-t border-white/8 pt-4 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-3 left-3.5 size-4 text-zinc-500" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un projet, une technologie, un rôle..."
                aria-label="Rechercher un projet"
                className="h-10 pl-10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap">
              {technologies.length > 0 && (
                <>
                  <SlidersHorizontal className="size-4 shrink-0 text-zinc-500" aria-hidden="true" />
                  <select
                    value={selectedTech}
                    onChange={(e) => setSelectedTech(e.target.value)}
                    aria-label="Filtrer par technologie"
                    className="h-10 min-w-0 flex-1 cursor-pointer rounded-xl border border-white/10 bg-[#08090a] px-3 text-xs font-medium text-zinc-200 focus:border-emerald-400 focus:outline-none sm:w-auto sm:flex-none sm:px-3.5"
                  >
                    <option value="all">Toutes les technologies</option>
                    {technologies.map((tech) => (
                      <option key={tech.id} value={tech.slug}>
                        {tech.name}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {hasFilters && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="shrink-0"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedTech('all');
                    setQuery('');
                  }}
                >
                  <X className="size-3.5" />
                  Réinitialiser
                </Button>
              )}
            </div>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-6 py-16 text-center">
          <p className="font-display text-xl font-semibold text-white">
            Aucun projet ne correspond à ces filtres.
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Essayez une autre catégorie ou réinitialisez votre recherche.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}
