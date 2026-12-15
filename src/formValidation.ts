export const FEEDBACK_MESSAGE_MIN = 10;
export const FEEDBACK_MESSAGE_MAX = 2000;
export const MAX_SALARY = Number.MAX_SAFE_INTEGER / 4;

export function textLength(value: string) {
  return Array.from(value.trim()).length;
}

export function validateFeedback(field: 'name' | 'email' | 'message', value: string): string {
  const clean = value.trim();
  if (field === 'name') {
    if (!clean) return 'Indiquez votre nom pour signer votre avis.';
    if (textLength(clean) > 80) return 'Votre nom dépasse 80 caractères. Vous pouvez utiliser une forme abrégée.';
    return '';
  }

  if (field === 'email') {
    if (!clean) return 'Indiquez une adresse e-mail pour recevoir une réponse.';
    if (!clean.includes('@')) return 'Il manque le signe @. Exemple : nom@exemple.mg.';
    const parts = clean.split('@');
    if (clean.length > 254) return 'Cette adresse dépasse 254 caractères. Vérifiez que vous avez copié uniquement votre adresse e-mail.';
    if (parts.length !== 2 || !parts[0] || /\s/.test(clean)) {
      return 'Vérifiez votre adresse e-mail : une seule arobase, sans espace, avec un nom avant @.';
    }
    if (!/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(parts[0])) {
      return 'Vérifiez les caractères avant @. Exemple : nom@exemple.mg.';
    }
    if (!/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z](?:[a-z0-9-]*[a-z0-9])?$/i.test(parts[1])) {
      return 'Vérifiez la partie après @. Exemple : exemple.mg.';
    }
    return '';
  }

  const count = textLength(clean);
  if (!count) return 'Décrivez votre suggestion ou indiquez à quel moment l’erreur s’est produite.';
  if (count < FEEDBACK_MESSAGE_MIN) {
    const remaining = FEEDBACK_MESSAGE_MIN - count;
    return remaining === 1 ? 'Ajoutez encore 1 caractère pour préciser votre avis.' :
      `Ajoutez encore ${remaining} caractères pour préciser votre avis.`;
  }
  if (count > FEEDBACK_MESSAGE_MAX) return `Raccourcissez votre message de ${count - FEEDBACK_MESSAGE_MAX} caractères.`;
  return '';
}

export function validateSalary(value: string, badInput = false): string {
  const amount = Number(value);
  if (badInput || !Number.isFinite(amount)) return 'Saisissez le montant en chiffres, sans « Ar ».';
  if (!value.trim()) return 'Indiquez un salaire en ariary pour lancer le calcul.';
  if (amount < 0) return 'Le salaire ne peut pas être négatif. Saisissez 0 Ar ou plus.';
  if (amount > MAX_SALARY) return 'Ce montant dépasse la limite du calculateur. Vérifiez le montant saisi.';
  return '';
}

export function validateChildren(value: string, badInput = false): string {
  const count = Number(value);
  if (badInput || !Number.isSafeInteger(count)) return 'Saisissez un nombre entier d’enfants, par exemple 0, 1 ou 2.';
  if (count < 0) return 'Le nombre d’enfants ne peut pas être négatif. Saisissez 0 si vous n’avez pas d’enfant à charge.';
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
