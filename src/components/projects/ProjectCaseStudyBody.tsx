import { CheckCircle2, Cpu, Layers, Target, TrendingUp } from 'lucide-react';
import { ProjectGalleryLightbox } from '@/components/common/ProjectGalleryLightbox';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { Project } from '@/types';

export function ProjectCaseStudyBody({ project }: Readonly<{ project: Project }>) {
  return (
    <>
      {project.technologies.length > 0 && (
        <section className="mt-12 rounded-2xl border border-white/10 bg-[#101214] p-6">
          <h2 className="mb-4 font-mono text-[11px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
            Stack & Technologies utilisées
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge key={tech.id} className="px-3 py-1.5 text-xs normal-case">
                <span
                  className="size-2 rounded-full"
                  style={{ backgroundColor: tech.color || '#22c55e' }}
                />
                {tech.name}
              </Badge>
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 space-y-10">
        {(project.context || project.problem) && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.context && (
              <Card className="p-7">
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                  <Layers className="size-5 text-emerald-400" />
                  Contexte
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                  {project.context}
                </p>
              </Card>
            )}

            {project.problem && (
              <Card className="p-7">
                <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
                  <Target className="size-5 text-emerald-400" />
                  Problématique
                </h2>
                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
                  {project.problem}
                </p>
              </Card>
            )}
          </div>
        )}

        {project.objectives && project.objectives.length > 0 && (
          <Card className="p-7">
            <h2 className="font-display text-2xl font-bold text-white">Objectifs clés</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {project.architecture && (
          <Card className="p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              <Cpu className="size-5 text-emerald-400" />
              Architecture & Choix techniques
            </h2>
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-zinc-300">
              {project.architecture}
            </p>
          </Card>
        )}

        {project.features && project.features.length > 0 && (
          <Card className="p-7">
            <h2 className="font-display text-2xl font-bold text-white">Fonctionnalités livrées</h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-white/8 bg-white/[0.02] p-3.5 text-sm text-zinc-200"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {project.galleryImages && project.galleryImages.length > 0 && (
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-white">Galerie visuelle</h2>
            <ProjectGalleryLightbox images={project.galleryImages} />
          </section>
        )}

        {project.results && project.results.length > 0 && (
          <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-7">
            <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-white">
              <TrendingUp className="size-5 text-emerald-400" />
              Résultats & Impact
            </h2>
            <ul className="mt-4 space-y-2.5">
              {project.results.map((res) => (
                <li key={res} className="flex items-start gap-2.5 text-sm text-emerald-100">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{res}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}
