import { useState, type FormEvent } from 'react';
import { LoaderCircle } from 'lucide-react';
import { track } from '@vercel/analytics';

const SEND_TIMEOUT_MS = 15_000;

export default function FeedbackPanel({ active }: { active: boolean }) {
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error' | 'timeout'>('idle');
  const isSending = status === 'pending';

  const handleFeedbackSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    const data = new FormData(event.currentTarget);

    setStatus('pending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const response = await fetch('https://formspree.io', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'strict-origin-when-cross-origin',
        signal: controller.signal,
      });
      if (!response.ok) {
        setStatus('error');
        track('Envoi_Avis', { statut: 'error' });
        return;
      }

      setFeedbackName('');
      setFeedbackEmail('');
      setFeedbackMessage('');
      setStatus('success');
      track('Envoi_Avis', { statut: 'success' });
    } catch {
      const failStatus = controller.signal.aborted ? 'timeout' : 'error';
      setStatus(failStatus);
      track('Envoi_Avis', { statut: failStatus });
    } finally {
      window.clearTimeout(timeout);
    }
  };

  if (!active) return null;

  return (
    <div className="content-panel">
      <h2 className="section-title">Avis</h2>

      <p className="mb-6 text-secondary">
        Partagez une suggestion ou signalez une erreur. Votre nom, votre adresse e-mail et votre message sont transmis à Formspree.
      </p>

      <span role="status" className="sr-only">
        {isSending ? 'Envoi du message en cours.' : status === 'success' ? 'Message envoyé.' : ''}
      </span>

      {status === 'success' ? (
        <div className="feedback-success">
          <div className="text-emerald-500 text-4xl mb-3">✓</div>
          <h3 className="text-lg font-semibold mb-2 text-success">Message envoyé !</h3>
          <p className="text-sm text-secondary">Merci pour votre avis.</p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="primary-action mt-4 px-4 py-3"
          >
            Écrire un autre message
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleFeedbackSubmit}
          aria-busy={isSending}
          className="space-y-6"
        >
          <fieldset disabled={isSending} className="min-w-0 space-y-6">
            <div>
              <label htmlFor="feedback-name" className="field-label">
                Nom
              </label>
              <input
                type="text"
                id="feedback-name"
                name="name"
                autoComplete="name"
                value={feedbackName}
                onChange={(e) => setFeedbackName(e.target.value)}
                required
                className="form-field"
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="feedback-email" className="field-label">
                Email
              </label>
              <input
                type="email"
                id="feedback-email"
                name="email"
                autoComplete="email"
                value={feedbackEmail}
                onChange={(e) => setFeedbackEmail(e.target.value)}
                required
                className="form-field"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="feedback-message" className="field-label">
                Message
              </label>
              <textarea
                id="feedback-message"
                name="message"
                value={feedbackMessage}
                onChange={(e) => setFeedbackMessage(e.target.value)}
                required
                rows={5}
                className="form-field feedback-message"
                placeholder="Votre message..."
              />
            </div>

            {(status === 'error' || status === 'timeout') && (
              <p role="alert" className="text-error">
                {status === 'timeout'
                  ? 'Le délai de réponse est dépassé. L’envoi n’a pas pu être confirmé.'
                  : 'Impossible de confirmer l’envoi du message. Réessayez dans un instant.'}
              </p>
            )}
            <button
              type="submit"
              className="primary-action feedback-submit"
            >
              {isSending && <LoaderCircle aria-hidden="true" className="loading-icon" />}
              {isSending ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
