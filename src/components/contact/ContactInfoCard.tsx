import { Download, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button-variants';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { normalizeMediaUrl } from '@/lib/utils';
import type { Profile } from '@/types';

export function ContactInfoCard({ profile }: Readonly<{ profile: Profile | null | undefined }>) {
  const cvUrl = normalizeMediaUrl(profile?.cvUrl);
  const email = profile?.email?.trim();
  const phone = profile?.phone?.trim();
  const location = profile?.location?.trim();
  const githubUrl = profile?.githubUrl?.trim();
  const linkedinUrl = profile?.linkedinUrl?.trim();
  const hasLinks = Boolean(githubUrl || linkedinUrl || cvUrl);
  const hasDetails = Boolean(email || phone || location);

  if (!hasDetails && !hasLinks) return null;

  return (
    <Card className="space-y-4 p-5 sm:space-y-5 sm:p-7">
      {email && (
        <a
          href={`mailto:${email}`}
          className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-white/[0.03] sm:gap-4"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Mail className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-zinc-500 uppercase">Email direct</p>
            <p className="mt-0.5 break-all text-sm font-semibold text-white">{email}</p>
          </div>
        </a>
      )}

      {phone && (
        <a
          href={`tel:${phone.replace(/\s+/g, '')}`}
          className="flex items-start gap-3.5 rounded-xl p-2 transition-colors hover:bg-white/[0.03] sm:gap-4"
        >
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Phone className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-zinc-500 uppercase">Téléphone</p>
            <p className="mt-0.5 break-words text-sm font-semibold text-white">{phone}</p>
          </div>
        </a>
      )}

      {location && (
        <div className="flex items-start gap-3.5 p-2 sm:gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <MapPin className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-zinc-500 uppercase">Localisation</p>
            <p className="mt-0.5 break-words text-sm font-semibold text-white">{location}</p>
          </div>
        </div>
      )}

      {hasDetails && hasLinks && <Separator />}

      {hasLinks && (
        <div className="flex flex-wrap gap-3">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'default' })}
            >
              <Github className="size-4" />
              GitHub
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'outline', size: 'default' })}
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
          )}
          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: 'emeraldOutline', size: 'default' })}
            >
              <Download className="size-4" />
              CV PDF
            </a>
          )}
        </div>
      )}
    </Card>
  );
}
