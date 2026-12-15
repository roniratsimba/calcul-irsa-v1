export const FEEDBACK_MESSAGE_MIN = 10;
export const FEEDBACK_MESSAGE_MAX = 2000;
export const MAX_SALARY = Number.MAX_SAFE_INTEGER / 4;

export function textLength(value: string) {
  return Array.from(value.trim()).length;
}

export function validateFeedback(field: 'name' | 'email' | 'message', value: string): string {
  const clean = value.trim();
  if (field === 'name') {
    if (!clean) return 'Indique ton nom pour signer ton avis.';
    if (textLength(clean) > 80) return 'Ton nom dépasse 80 caractères. Tu peux utiliser un nom plus court.';
    return '';
  }

  if (field === 'email') {
    if (!clean) return 'Indique une adresse e-mail pour qu’on puisse te répondre.';
    if (!clean.includes('@')) return 'Il manque le signe @. Exemple : nom@exemple.mg.';
    const parts = clean.split('@');
    if (clean.length > 254) return 'Cette adresse dépasse 254 caractères. Vérifie que tu as copié uniquement ton e-mail.';
    if (parts.length !== 2 || !parts[0] || /\s/.test(clean)) {
      return 'Vérifie ton e-mail : une seule arobase, sans espace, avec un nom avant @.';
    }
    if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(parts[0])) {
      return 'Vérifie les caractères avant @. Exemple : nom@exemple.mg.';
    }
    if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i.test(parts[1])) {
      return 'Vérifie la partie après @. Exemple : exemple.mg.';
    }
    return '';
  }

  const count = textLength(clean);
  if (!count) return 'Décris ta suggestion ou indique à quel moment tu as vu l’erreur.';
  if (count < FEEDBACK_MESSAGE_MIN) {
    const remaining = FEEDBACK_MESSAGE_MIN - count;
    return remaining === 1 ? 'Ajoute encore 1 caractère pour préciser ton avis.' :
      `Ajoute encore ${remaining} caractères pour préciser ton avis.`;
  }
  if (count > FEEDBACK_MESSAGE_MAX) return `Raccourcis ton message de ${count - FEEDBACK_MESSAGE_MAX} caractères.`;
  return '';
}

export function validateSalary(value: string, badInput = false): string {
  const amount = Number(value);
  if (badInput || !Number.isFinite(amount)) return 'Saisis le montant en chiffres, sans « Ar ».';
  if (!value.trim()) return 'Indique un salaire en ariary pour lancer le calcul.';
  if (amount < 0) return 'Le salaire ne peut pas être négatif. Saisis 0 Ar ou plus.';
  if (amount > MAX_SALARY) return 'Ce montant dépasse la limite du calculateur. Vérifie les chiffres saisis.';
  return '';
}

export function validateChildren(value: string, badInput = false): string {
  const count = Number(value);
  if (badInput || !Number.isSafeInteger(count)) return 'Saisis un nombre entier d’enfants, par exemple 0, 1 ou 2.';
  if (count < 0) return 'Le nombre d’enfants ne peut pas être négatif. Saisis 0 si tu n’en as pas à charge.';
  return '';
}

// Formspree’s client recognizes a JSON receipt with a string "next".
// Never follow that value; we only use it as an acknowledgment signal.
export function isFeedbackReceipt(value: unknown): boolean {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const receipt = value as Record<string, unknown>;
  if (receipt.ok === false || typeof receipt.error === 'string' ||
      (Array.isArray(receipt.errors) && receipt.errors.length > 0)) return false;
  return receipt.ok === true || typeof receipt.next === 'string';
}
