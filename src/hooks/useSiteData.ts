import { useQuery } from '@tanstack/react-query';
import { hasItems, hasRecord, hasText, pickText } from '@/lib/content';
import {
  educationService,
  experiencesService,
  profileService,
  projectsService,
  settingsService,
  skillsService,
  technologiesService,
} from '@/services';
import type { Education, Experience, Profile, Project, SiteSettings, Skill, Technology } from '@/types';

export type SiteSectionId =
  | 'hero'
  | 'projets'
  | 'competences'
  | 'parcours'
  | 'a-propos'
  | 'contact';

export interface SiteSection {
  id: SiteSectionId;
  label: string;
  to: string;
}

function isReady(value: unknown): boolean {
  return hasText(value) || hasItems(value as unknown[]) || hasRecord(value);
}

export function useSiteData() {
  const profileQuery = useQuery({ queryKey: ['profile'], queryFn: profileService.get });
  const settingsQuery = useQuery({ queryKey: ['settings'], queryFn: settingsService.getPublic });
  const featuredQuery = useQuery({
    queryKey: ['projects', 'featured'],
    queryFn: () => projectsService.list({ featured: true, limit: 6 }),
  });
  const projectsQuery = useQuery({
    queryKey: ['projects', 'all'],
    queryFn: () => projectsService.list({ limit: 50 }),
  });
  const technologiesQuery = useQuery({
    queryKey: ['technologies'],
    queryFn: technologiesService.list,
  });
  const skillsQuery = useQuery({ queryKey: ['skills'], queryFn: skillsService.list });
  const experiencesQuery = useQuery({
    queryKey: ['experiences'],
    queryFn: experiencesService.list,
  });
  const educationQuery = useQuery({
    queryKey: ['education'],
    queryFn: educationService.list,
  });

  const queries = [
    profileQuery,
    settingsQuery,
    featuredQuery,
    projectsQuery,
    technologiesQuery,
    skillsQuery,
    experiencesQuery,
    educationQuery,
  ];

  const profile = profileQuery.isSuccess && isReady(profileQuery.data)
    ? (profileQuery.data as Profile)
    : undefined;
  const settings = settingsQuery.isSuccess && isReady(settingsQuery.data)
    ? (settingsQuery.data as SiteSettings)
    : undefined;
  const allProjects =
    projectsQuery.isSuccess && Array.isArray(projectsQuery.data)
      ? projectsQuery.data.filter(
          (project): project is Project =>
            Boolean(project && hasText(project.title) && hasText(project.slug)),
        )
      : [];
  const featuredProjects =
    featuredQuery.isSuccess && Array.isArray(featuredQuery.data)
      ? featuredQuery.data.filter(
          (project): project is Project =>
            Boolean(project && hasText(project.title) && hasText(project.slug)),
        )
      : [];
  const skills =
    skillsQuery.isSuccess && Array.isArray(skillsQuery.data)
      ? skillsQuery.data.filter((skill): skill is Skill => Boolean(skill && hasText(skill.name)))
      : [];
  const technologies =
    technologiesQuery.isSuccess && Array.isArray(technologiesQuery.data)
      ? technologiesQuery.data.filter(
          (tech): tech is Technology => Boolean(tech && hasText(tech.name)),
        )
      : [];
  const experiences =
    experiencesQuery.isSuccess && Array.isArray(experiencesQuery.data)
      ? experiencesQuery.data.filter(
          (exp): exp is Experience =>
            Boolean(exp && (hasText(exp.role) || hasText(exp.company))),
        )
      : [];
  const education =
    educationQuery.isSuccess && Array.isArray(educationQuery.data)
      ? educationQuery.data.filter(
          (item): item is Education =>
            Boolean(item && (hasText(item.title) || hasText(item.institution))),
        )
      : [];

  const hasHero = Boolean(profile && hasText(profile.fullName));
  const hasProjects = allProjects.length > 0;
  const hasSkills = skills.length > 0 || technologies.length > 0;
  const hasParcours = experiences.length > 0 || education.length > 0;
  const showServices = Boolean(profile && hasItems(profile.services) && (settings?.showServices ?? true));
  const showProcess = Boolean(profile && hasItems(profile.processSteps) && (settings?.showProcess ?? true));
  const showTestimonials = Boolean(
    profile && hasItems(profile.testimonials) && (settings?.showTestimonials ?? true),
  );
  const hasAPropos = Boolean(
    profile &&
      (hasText(profile.bio) ||
        hasText(profile.secondaryBio) ||
        hasItems(profile.highlights) ||
        showServices ||
        showProcess ||
        showTestimonials),
  );
  const hasContactDetails =
    Boolean(profile) &&
    Boolean(
      profile &&
        (hasText(profile.email) || hasText(profile.phone) || hasText(profile.location)),
    );
  const hasContact =
    hasContactDetails ||
    Boolean(
      profile &&
        (hasText(profile.githubUrl) ||
          hasText(profile.linkedinUrl) ||
          hasText(profile.websiteUrl) ||
          hasText(profile.twitterUrl)),
    );

  const sections: SiteSection[] = [
    hasProjects && { id: 'projets', label: 'Projets', to: '/#projets' },
    hasSkills && { id: 'competences', label: 'Compétences', to: '/#competences' },
    hasParcours && { id: 'parcours', label: 'Parcours', to: '/#parcours' },
    hasAPropos && { id: 'a-propos', label: 'À propos', to: '/#a-propos' },
    hasContact && { id: 'contact', label: 'Contact', to: '/#contact' },
  ].filter(Boolean) as SiteSection[];

  const socialLinks = profile
    ? [
        hasText(profile.githubUrl) && { kind: 'github', href: profile.githubUrl },
        hasText(profile.linkedinUrl) && { kind: 'linkedin', href: profile.linkedinUrl },
        hasText(profile.websiteUrl) && { kind: 'web', href: profile.websiteUrl },
        hasText(profile.twitterUrl) && { kind: 'twitter', href: profile.twitterUrl },
      ].filter(
        (item): item is { kind: 'github' | 'linkedin' | 'web' | 'twitter'; href: string } =>
          Boolean(item),
      )
    : [];

  return {
    queries,
    isLoading: queries.some((query) => query.isPending),
    isError: profileQuery.isError && projectsQuery.isError,
    refetch: () => queries.forEach((query) => void query.refetch()),
    isCoreLoading: profileQuery.isPending || projectsQuery.isPending,
    isCoreError: profileQuery.isError && projectsQuery.isError,
    sectionsLoading: {
      projects: projectsQuery.isPending,
      skills: skillsQuery.isPending || technologiesQuery.isPending,
      parcours: experiencesQuery.isPending || educationQuery.isPending,
      about: profileQuery.isPending,
      contact: profileQuery.isPending,
    },
    sectionsError: {
      projects: projectsQuery.isError,
      skills: skillsQuery.isError || technologiesQuery.isError,
      parcours: experiencesQuery.isError || educationQuery.isError,
      about: profileQuery.isError,
      contact: profileQuery.isError,
    },
    profile,
    settings,
    allProjects,
    featuredProjects,
    skills,
    technologies,
    experiences,
    education,
    sections,
    socialLinks,
    hasHero,
    hasProjects,
    hasSkills,
    hasParcours,
    hasAPropos,
    hasContact,
    hasContactDetails,
    siteName: pickText(profile?.fullName, settings?.siteName) ?? 'Portfolio',
    hasSocials: socialLinks.length > 0,
    hasCv: Boolean(profile && hasText(profile.cvUrl)),
  };
}

export type SiteData = ReturnType<typeof useSiteData>;
