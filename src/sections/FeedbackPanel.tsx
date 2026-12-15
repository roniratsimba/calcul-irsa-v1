import { useRef, useState, type FormEvent } from 'react';
import { CircleAlert, LoaderCircle } from 'lucide-react';
import { track } from '@vercel/analytics';
import { FEEDBACK_MESSAGE_MAX, isFeedbackReceipt, textLength, validateFeedback } from '../formValidation';

const FEEDBACK_ENDPOINT = 'https://formspree.io/f/mljnnpeo';
const SEND_TIMEOUT_MS = 15_000;
const EMPTY = { name: '', email: '', message: '' };
const FIELDS = ['name', 'email', 'message'] as const;
type Field = typeof FIELDS[number];
const SEND_ERRORS = {
  offline: 'Vous êtes hors connexion. Votre texte est conservé. Reconnectez-vous avant de réessayer.',
  timeout: 'Formspree n’a pas répondu à temps. Votre texte est conservé, mais l’envoi n’est pas confirmé.',
  restricted: 'Le service de réception a bloqué cet envoi. Votre message reste dans le formulaire.',
  limited: 'Trop d’envois rapprochés. Patientez avant de réessayer. Votre texte est conservé.',
  unavailable: 'Le service d’avis est indisponible pour le moment. Votre texte est conservé.',
  rejected: 'Le service d’avis a refusé le message. Vérifiez votre adresse e-mail et votre message avant de réessayer.',
  network: 'Impossible de joindre le service d’avis. Vérifiez votre connexion, puis réessayez.',
  unconfirmed: 'Le service a répondu sans confirmer l’envoi. Votre texte est conservé.',
} as const;
type SendError = keyof typeof SEND_ERRORS;
type Status = 'idle' | 'pending' | 'success' | SendError;

export default function FeedbackPanel({ active }: { active: boolean }) {
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [attempt, setAttempt] = useState(0);
  const sending = useRef(false);
  const isSending = status === 'pending';

  const touch = (field: Field) => setTouched(previous => ({ ...previous, [field]: true }));
  const change = (field: Field, value: string) => {
    setValues(previous => ({ ...previous, [field]: value }));
    if (value.trim()) touch(field);
    if (status !== 'idle') setStatus('idle');
  };
  const fieldError = (field: Field) => touched[field] || submitted ? validateFeedback(field, values[field]) : '';
  const nameError = fieldError('name');
  const emailError = fieldError('email');
  const messageError = fieldError('message');
  const sendError = status in SEND_ERRORS ? SEND_ERRORS[status as SendError] : '';

  const reportFailure = (reason: SendError) => {
    setStatus(reason);
    setAttempt(previous => previous + 1);
    track('Envoi_Avis', { statut: reason });
  };

  const handleFeedbackSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    setSubmitted(true);
    const invalid = FIELDS.find(field => validateFeedback(field, values[field]));
    if (invalid) {
      setStatus('idle');
      requestAnimationFrame(() => (form.elements.namedItem(invalid) as HTMLElement | null)?.focus());
      return;
    }
    if (!navigator.onLine) {
      reportFailure('offline');
      return;
    }

    const data = new FormData();
    for (const field of FIELDS) data.set(field, values[field].trim());
    sending.current = true;
    setStatus('pending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
    try {
      const response = await fetch(FEEDBACK_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'strict-origin-when-cross-origin',
        signal: controller.signal,
      });
      if (!response.ok) {
        if (response.status === 429) reportFailure('limited');
        else if (response.status === 451) reportFailure('restricted');
        else if ([400, 422].includes(response.status)) reportFailure('rejected');
        else reportFailure('unavailable');
        return;
      }
      const contentType = response.headers.get('content-type') ?? '';
      const receipt: unknown = contentType.includes('application/json') ? await response.json().catch(() => null) : null;
      if (controller.signal.aborted) {
        reportFailure('timeout');
        return;
      }
      if (!isFeedbackReceipt(receipt)) {
        reportFailure('unconfirmed');
        return;
      }
      setValues(EMPTY);
      setTouched({});
      setSubmitted(false);
      setStatus('success');
      track('Envoi_Avis', { statut: 'success' });
    } catch {
      reportFailure(controller.signal.aborted ? 'timeout' : navigator.onLine ? 'network' : 'offline');
    } finally {
      window.clearTimeout(timeout);
      sending.current = false;
    }
  };

  if (!active) return null;

  return (
    <div className="content-panel">
      <h2 className="section-title">Avis</h2>
      <p className="mb-6 text-secondary">
        Une suggestion ou une erreur dans le calcul ? Décrivez ce que vous avez constaté, sans communiquer de données salariales personnelles.
        Votre nom, votre adresse e-mail et votre message sont transmis à Formspree.
      </p>
      <span role="status" className="sr-only">
        {isSending ? 'Envoi du message en cours.' : status === 'success' ? 'Message envoyé.' : ''}
      </span>

      {status === 'success' ? (
        <div className="feedback-success">
          <div aria-hidden="true" className="irsa-success-check text-success">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" focusable="false">
              <path d="m5 12 4 4L19 6" pathLength="1" />
            </svg>
          </div>
          <h3 className="irsa-state-swap-active text-lg font-semibold mb-2 text-success">Message envoyé !</h3>
          <p className="text-sm text-secondary">Merci pour votre avis.</p>
          <button type="button" onClick={() => setStatus('idle')} className="primary-action mt-4 px-4 py-3">
            Écrire un autre message
          </button>
        </div>
      ) : (
        <form noValidate onSubmit={handleFeedbackSubmit} aria-busy={isSending} className="space-y-6">
          <fieldset disabled={isSending} className="min-w-0 space-y-6">
            <div>
              <label htmlFor="feedback-name" className="field-label">Nom</label>
              <input
                type="text" id="feedback-name" name="name" autoComplete="name" required
                value={values.name} onChange={e => change('name', e.target.value)} onBlur={() => touch('name')}
                aria-invalid={!!nameError || undefined} aria-describedby={nameError ? 'feedback-name-error' : undefined}
                className="form-field" placeholder="Votre nom"
              />
              {nameError && <p id="feedback-name-error" className="mt-2 text-sm text-error">{nameError}</p>}
            </div>
            <div>
              <label htmlFor="feedback-email" className="field-label">Adresse e-mail</label>
              <input
                type="email" id="feedback-email" name="email" autoComplete="email" required
                value={values.email} onChange={e => change('email', e.target.value)} onBlur={() => touch('email')}
                aria-invalid={!!emailError || undefined} aria-describedby={emailError ? 'feedback-email-error' : undefined}
                className="form-field" placeholder="nom@exemple.mg"
              />
              {emailError && <p id="feedback-email-error" className="mt-2 text-sm text-error">{emailError}</p>}
            </div>
            <div>
              <label htmlFor="feedback-message" className="field-label">Message</label>
              <textarea
                id="feedback-message" name="message" required rows={5}
                value={values.message} onChange={e => change('message', e.target.value)} onBlur={() => touch('message')}
                aria-invalid={!!messageError || undefined}
                aria-describedby={messageError ? 'feedback-message-error feedback-count' : 'feedback-count'}
                className="form-field feedback-message" placeholder="Ex. : en mode net → brut, le résultat affiché…"
              />
              <div className="mt-2 flex flex-wrap justify-between gap-x-3 gap-y-1 text-sm">
                {messageError && <p id="feedback-message-error" className="text-error">{messageError}</p>}
                <p id="feedback-count" className="ml-auto text-secondary">{textLength(values.message)} / {FEEDBACK_MESSAGE_MAX}</p>
              </div>
            </div>
            {sendError && (
              <div key={attempt} role="alert" className="irsa-form-error text-error">
                <CircleAlert aria-hidden="true" size={20} className="shrink-0" />
                <p>{sendError}</p>
              </div>
            )}
            <button type="submit" className="primary-action feedback-submit">
              {isSending && <LoaderCircle aria-hidden="true" className="loading-icon" />}
              <span key={isSending ? 'pending' : 'idle'} className="irsa-state-swap irsa-state-swap-active">
                {isSending ? 'Envoi en cours…' : 'Envoyer le message'}
              </span>
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
