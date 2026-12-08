import { motion } from 'motion/react';
import { Reveal, SectionHeader } from '@/components/common/MotionPrimitives';
import { hasText } from '@/lib/content';
import type { Skill, Technology } from '@/types';

export function SkillsAndTechSection({
  skills,
  technologies,
}: Readonly<{
  skills: Skill[];
  technologies: Technology[];
}>) {
  const validSkills = skills.filter((skill) => hasText(skill.name));
  const validTechnologies = technologies.filter((tech) => hasText(tech.name));

  if (validSkills.length === 0 && validTechnologies.length === 0) return null;

  const groupedSkills = validSkills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const key = skill.category?.trim() || 'Autres';
    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});

  return (
    <section id="competences" className="border-t border-white/8 py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Expertise Technique"
          title="Compétences &"
          accent="Technologies."
          subtitle="Une maîtrise complète de la chaîne applicative : interfaces soignées, APIs robustes, bases de données relationnelles et applications mobiles."
        />

        {Object.keys(groupedSkills).length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {Object.entries(groupedSkills).map(([category, list], groupIdx) => (
              <Reveal key={category} delay={groupIdx * 0.08}>
                <div className="card-surface h-full rounded-2xl p-6 sm:p-7">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2 sm:mb-6">
                    <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                      {category}
                    </h3>
                    <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald-400">
                      {list.length} domaines
                    </span>
                  </div>

                  <div className="space-y-5">
                    {list.map((skill) => (
                      <div key={skill.id} className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-sm font-semibold text-zinc-100">{skill.name}</span>
                          <span className="font-mono text-xs text-emerald-400">
                            {skill.level}% · {skill.yearsOfExperience} ans
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-green-300"
                          />
                        </div>
                        {skill.description?.trim() && (
                          <p className="text-xs leading-relaxed text-zinc-400">
                            {skill.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {validTechnologies.length > 0 && (
          <Reveal delay={0.15} className="mt-14">
            <div className="rounded-2xl border border-white/10 bg-[#0e1012] p-6 sm:p-8">
              <p className="mb-5 font-mono text-[11px] font-semibold tracking-[0.2em] text-emerald-400 uppercase">
                Stack & Outils au quotidien
              </p>
              <div className="flex flex-wrap gap-2.5">
                {validTechnologies.map((tech) => (
                  <div
                    key={tech.id}
                    className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-zinc-200 transition-all hover:border-emerald-400/45 hover:bg-emerald-500/10 hover:text-white"
                  >
                    <span
                      className="size-2.5 rounded-full transition-transform group-hover:scale-125"
                      style={{ backgroundColor: tech.color || '#22c55e' }}
                      aria-hidden="true"
                    />
                    <span>{tech.name}</span>
                    {tech.category?.trim() && (
                      <span className="font-mono text-[10px] text-zinc-500">{tech.category}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
