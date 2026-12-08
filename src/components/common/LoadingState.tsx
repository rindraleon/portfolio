import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CoreSpinLoader } from '@/components/ui/core-spin-loader';
import { Skeleton } from '@/components/ui/skeleton';

export function LoadingState({
  message = 'Chargement du portfolio...',
}: Readonly<{ message?: string }>) {
  return (
    <div className="flex min-h-[70vh] w-full items-center justify-center px-6 py-24">
      <CoreSpinLoader label={message} />
    </div>
  );
}

export function SectionSkeleton() {
  return (
    <section className="border-t border-white/8 py-16 sm:py-24 md:py-32" aria-hidden="true">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 space-y-4">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="h-10 w-2/3 max-w-lg" />
          <Skeleton className="h-4 w-full max-w-xl" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <Skeleton key={item} className="h-48 w-full" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ErrorState({
  title = 'Impossible de charger les données',
  message = 'Le serveur API est momentanément indisponible. Veuillez réessayer.',
  onRetry,
}: Readonly<{
  title?: string;
  message?: string;
  onRetry?: () => void;
}>) {
  return (
    <div
      role="alert"
      className="mx-auto flex min-h-[55vh] max-w-lg flex-col items-center justify-center px-6 text-center"
    >
      <span className="grid size-14 place-items-center rounded-2xl border border-red-500/30 bg-red-500/10 text-red-400">
        <AlertTriangle className="size-6" />
      </span>
      <h2 className="mt-5 font-display text-2xl font-bold text-white">{title}</h2>
      <p className="mt-2 text-sm text-zinc-400">{message}</p>
      {onRetry && (
        <Button className="mt-6" onClick={onRetry}>
          <RefreshCw className="size-4" />
          Réessayer
        </Button>
      )}
    </div>
  );
}
