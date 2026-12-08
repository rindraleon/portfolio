import { Briefcase, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Reveal, SectionHeader } from '@/components/common/MotionPrimitives';
import { hasText } from '@/lib/content';
import type { Education, Experience } from '@/types';

function formatPeriod(start: string, end: string | null, isCurrent: boolean): string {
  const fmt = (d: string) =>
    new Date(d).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' });
  const startLabel = fmt(start);
  const endLabel = isCurrent || !end ? "Aujourd'hui" : fmt(end);
  return `${startLabel} — ${endLabel}`;
}

export function ExperienceEducationSection({
  experiences,
  education,
}: Readonly<{
  experiences: Experience[];
  education: Education[];
}>) {
  const validExperiences = experiences.filter(
    (exp) => hasText(exp.role) || hasText(exp.company) || hasText(exp.summary),
  );
  const validEducation = education.filter(
    (item) => hasText(item.title) || hasText(item.institution),
  );

  if (validExperiences.length === 0 && validEducation.length === 0) return null;

  const subtitle =
    validExperiences.length > 0 && validEducation.length > 0
      ? "Des expériences concrètes et une formation solide au service de projets fiables et ambitieux."
      : validExperiences.length > 0
        ? "Des expériences concrètes au service de projets fiables et ambitieux."
        : 'Des formations et certifications qui structurent une expertise technique solide et actuelle.';

  return (
    <section id="parcours" className="border-t border-white/8 bg-[#0b0d0f]/70 py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Parcours professionnel"
          title="Expériences &"
          accent="Formation."
          subtitle={subtitle}
        />

        <div
          className={`grid grid-cols-1 gap-10 ${
            validExperiences.length > 0 && validEducation.length > 0 ? 'lg:grid-cols-2 lg:gap-12' : ''
          }`}
        >
          {validExperiences.length > 0 && (
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Briefcase className="size-4" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">Expériences professionnelles</h3>
                </div>
              </Reveal>

              <div className="space-y-5">
                {validExperiences.map((exp, idx) => (
                  <Reveal key={exp.id} delay={idx * 0.07}>
                    <article className="card-surface rounded-2xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h4 className="font-display text-lg font-bold text-white">{exp.role}</h4>
                          <p className="mt-0.5 text-sm font-semibold text-emerald-400">
                            {exp.companyUrl?.trim() ? (
                              <a href={exp.companyUrl} target="_blank" rel="noreferrer" className="hover:underline">
                                {exp.company}
                              </a>
                            ) : (
                              exp.company
                            )}
                            {exp.employmentType?.trim() && (
                              <span className="font-normal text-zinc-500"> · {exp.employmentType}</span>
                            )}
                          </p>
                        </div>
                        {exp.isCurrent && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                            En cours
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                        {(hasText(exp.startDate) || exp.isCurrent) && (
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5" />
                            {formatPeriod(exp.startDate, exp.endDate, exp.isCurrent)}
                          </span>
                        )}
                        {exp.location?.trim() && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5" />
                            {exp.location}
                          </span>
                        )}
                      </div>

                      {exp.summary?.trim() && (
                        <p className="mt-4 text-sm leading-relaxed text-zinc-300">{exp.summary}</p>
                      )}

                      {exp.highlights?.length > 0 && (
                        <ul className="mt-4 space-y-2">
                          {exp.highlights.filter((h) => hasText(h)).map((h) => (
                            <li key={h} className="flex gap-2.5 text-sm text-zinc-400">
                              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.technologies?.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.technologies.filter((t) => hasText(t)).map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          {validEducation.length > 0 && (
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <GraduationCap className="size-4" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">Formations & Certifications</h3>
                </div>
              </Reveal>

              <div className="space-y-5">
                {validEducation.map((edu, idx) => (
                  <Reveal key={edu.id} delay={idx * 0.07}>
                    <article className="card-surface rounded-2xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-emerald-400 uppercase">
                            {edu.type === 'CERTIFICATION' ? 'Certification' : 'Formation'}
                          </p>
                          <h4 className="mt-1 font-display text-lg font-bold text-white">{edu.title}</h4>
                          <p className="mt-0.5 text-sm font-medium text-zinc-300">{edu.institution}</p>
                        </div>
                        {edu.isCurrent && (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-400">
                            En cours
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-400">
                        {(hasText(edu.startDate) || edu.isCurrent) && (
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="size-3.5" />
                            {formatPeriod(edu.startDate, edu.endDate, edu.isCurrent)}
                          </span>
                        )}
                        {edu.location?.trim() && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="size-3.5" />
                            {edu.location}
                          </span>
                        )}
                      </div>

                      {edu.description?.trim() && (
                        <p className="mt-4 text-sm leading-relaxed text-zinc-400">{edu.description}</p>
                      )}

                      {edu.credentialUrl?.trim() && (
                        <a
                          href={edu.credentialUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                        >
                          Voir la certification →
                        </a>
                      )}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
