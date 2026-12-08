import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { normalizeMediaUrl } from '@/lib/utils';
import type { ProjectGalleryImage } from '@/types';

export function ProjectGalleryLightbox({ images }: Readonly<{ images: ProjectGalleryImage[] }>) {
  const [active, setActive] = useState<ProjectGalleryImage | null>(null);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((img, idx) => {
          const url = normalizeMediaUrl(img.url);
          return (
            <button
              key={`${url}-${idx}`}
              type="button"
              onClick={() => setActive({ ...img, url })}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <img
                src={url}
                alt={img.alt || img.caption || `Aperçu ${idx + 1}`}
                loading="lazy"
                className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/75 text-[#f4f4f5] opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn className="size-4" />
              </span>
              {img.caption && (
                <div className="border-t border-white/10 bg-[#101214] px-4 py-2.5 text-xs text-zinc-400">
                  {img.caption}
                </div>
              )}
            </button>
          );
        })}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent>
          {active && (
            <>
              <img
                src={active.url}
                alt={active.alt || active.caption || 'Aperçu du projet'}
                className="mx-auto max-h-[80vh] w-auto object-contain"
              />
              {active.caption && (
                <p className="border-t border-white/10 px-5 py-3 text-sm text-zinc-300">
                  {active.caption}
                </p>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
