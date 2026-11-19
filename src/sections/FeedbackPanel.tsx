import { useState, type FormEvent } from 'react';

export default function FeedbackPanel({ isDarkMode, active }: { isDarkMode: boolean; active: boolean }) {
  const [feedbackName, setFeedbackName] = useState('');
  const [feedbackEmail, setFeedbackEmail] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');

  const handleFeedbackSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'pending') return;
    const data = new FormData(event.currentTarget);

    setStatus('pending');
    try {
      const response = await fetch('https://formspree.io/f/mrpzwqkz', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
        credentials: 'omit',
        redirect: 'error',
        referrerPolicy: 'no-referrer',
      });
      if (!response.ok) {
        setStatus('error');
        return;
      }

      setFeedbackName('');
      setFeedbackEmail('');
      setFeedbackMessage('');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (!active) return null;

  return (
    <div className={`${isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700/50' : 'bg-white/80 backdrop-blur-sm border border-slate-200/50'} rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl`}>
      <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Avis</h2>

      <p className={`mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
        Partagez une suggestion ou signalez une erreur. Votre nom, votre adresse e-mail et votre message sont transmis à Formspree.
      </p>

      {status === 'success' ? (
        <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-emerald-50 border border-emerald-200'} text-center`}>
          <div className="text-emerald-500 text-4xl mb-3">✓</div>
          <h3 role="status" className={`text-lg font-semibold mb-2 ${isDarkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>Message envoyé !</h3>
          <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Merci pour votre avis.</p>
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
          className="space-y-6"
        >
          <fieldset disabled={status === 'pending'} className="min-w-0 space-y-6">
            <div>
              <label htmlFor="feedback-name" className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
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
                className={`w-full border px-4 py-3 ${isDarkMode ? 'bg-slate-900/50 border-slate-600 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                placeholder="Votre nom"
              />
            </div>

            <div>
              <label htmlFor="feedback-email" className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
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
                className={`w-full border px-4 py-3 ${isDarkMode ? 'bg-slate-900/50 border-slate-600 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="feedback-message" className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                Message
              </label>
              <textarea
                id="feedback-message"
                name="message"
                value={feedbackMessage}
                onChange={(e) => setFeedbackMessage(e.target.value)}
                required
                rows={5}
                className={`w-full border px-4 py-3 ${isDarkMode ? 'bg-slate-900/50 border-slate-600 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none`}
                placeholder="Votre message..."
              />
            </div>

            {status === 'error' && (
              <p role="alert" className={isDarkMode ? 'text-red-300' : 'text-red-700'}>
                Le message n’a pas été envoyé. Réessayez dans un instant.
              </p>
            )}
            <button
              type="submit"
              className="w-full px-6 py-4 primary-action disabled:cursor-wait disabled:opacity-70"
            >
              {status === 'pending' ? 'Envoi en cours…' : 'Envoyer le message'}
            </button>
          </fieldset>
        </form>
      )}
    </div>
  );
}
