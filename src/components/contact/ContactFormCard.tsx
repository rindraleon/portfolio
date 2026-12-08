import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { contactService } from '@/services';

export function ContactFormCard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: contactService.send,
    onSuccess: () => {
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setErrorMessage(null);
      toast.success('Votre message a bien été envoyé ! Je vous répondrai très rapidement.');
    },
    onError: (err) => {
      const msg = err instanceof Error ? err.message : 'Erreur réseau inattendue.';
      setErrorMessage(msg);
      toast.error(msg);
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (mutation.isPending) return;
    setErrorMessage(null);

    if (name.trim().length < 2) {
      setErrorMessage('Veuillez indiquer votre nom complet (au moins 2 caractères).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMessage('Veuillez renseigner une adresse email valide.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMessage('Votre message doit contenir au moins 10 caractères.');
      return;
    }

    mutation.mutate({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || undefined,
      message: message.trim(),
      website,
    });
  }

  const submitContent = mutation.isPending ? (
    <>
      <Loader2 className="size-4 animate-spin" />
      Envoi en cours...
    </>
  ) : (
    <>
      <Send className="size-4" />
      Envoyer le message
    </>
  );

  return (
    <Card className="p-5 sm:p-7 md:p-8">
      {sent ? (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="size-8" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-bold text-white">
            Message envoyé avec succès
          </h3>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            Merci pour votre prise de contact. Votre message a été enregistré et une notification a
            été transmise.
          </p>
          <Button variant="emeraldOutline" className="mt-6" onClick={() => setSent(false)}>
            Envoyer un autre message
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="hidden" aria-hidden="true">
            <Label htmlFor="contact-website">Ne pas remplir</Label>
            <Input
              id="contact-website"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="contact-name">Nom complet *</Label>
              <Input
                id="contact-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contact-email">Adresse email *</Label>
              <Input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@entreprise.com"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-subject">Sujet</Label>
            <Input
              id="contact-subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Ex. Développement application React / NestJS"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="contact-message">Votre message *</Label>
            <Textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Décrivez votre besoin, vos objectifs et votre calendrier..."
            />
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
            {submitContent}
          </Button>
        </form>
      )}
    </Card>
  );
}
