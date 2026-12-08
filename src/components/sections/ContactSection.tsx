import { Reveal, SectionHeader } from '@/components/common/MotionPrimitives';
import { ContactFormCard } from '@/components/contact/ContactFormCard';
import { ContactInfoCard } from '@/components/contact/ContactInfoCard';
import type { Profile } from '@/types';

export function ContactSection({ profile }: Readonly<{ profile: Profile | null | undefined }>) {
  if (!profile) return null;

  const hasInfo =
    Boolean(profile.email?.trim()) ||
    Boolean(profile.phone?.trim()) ||
    Boolean(profile.location?.trim()) ||
    Boolean(profile.githubUrl?.trim()) ||
    Boolean(profile.linkedinUrl?.trim()) ||
    Boolean(profile.websiteUrl?.trim()) ||
    Boolean(profile.twitterUrl?.trim());

  if (!hasInfo) return null;

  return (
    <section id="contact" className="border-t border-white/8 py-16 sm:py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Contact & Collaboration"
          title="Parlons de votre"
          accent="prochain projet."
          subtitle="Disponible pour vos missions web, mobile, full-stack ou refonte d’architecture. Réponse garantie sous 24 à 48h ouvrées."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <ContactInfoCard profile={profile} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactFormCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
