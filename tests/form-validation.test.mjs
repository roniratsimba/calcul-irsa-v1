import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MAX_SALARY, isFeedbackReceipt, textLength, validateChildren, validateFeedback, validateSalary } from '../src/formValidation.ts';

test('les avis acceptent les noms réels et signalent les erreurs du champ concerné', () => {
  assert.match(validateFeedback('name', '   '), /nom/);
  assert.equal(validateFeedback('name', 'N. Rakoto-Andriamàna'), '');
  assert.match(validateFeedback('name', 'a'.repeat(81)), /80/);
  assert.match(validateFeedback('email', 'nom'), /signe @/);
  assert.match(validateFeedback('email', 'nom@exemple'), /après @/);
  assert.equal(validateFeedback('email', ' nom+irsa@exemple.mg '), '');
  assert.match(validateFeedback('email', 'nom@@exemple.mg'), /une seule arobase/);
});

test('le message d’avis précise combien de caractères ajouter ou retirer', () => {
  assert.match(validateFeedback('message', ' '), /Décrivez votre suggestion/);
  assert.match(validateFeedback('message', '123456789'), /encore 1 caractère /);
  assert.match(validateFeedback('message', 'a'.repeat(2003)), /de 3 caractères/);
  assert.equal(validateFeedback('message', 'Avis détaillé'), '');
  assert.equal(textLength('🙂'), 1);
});

test('les saisies du calculateur distinguent vide, négatif et fractionnaire', () => {
  assert.match(validateSalary(''), /Indiquez un salaire/);
  assert.match(validateSalary('-50'), /négatif/);
  assert.match(validateSalary('1e100'), /limite/);
  assert.match(validateSalary('', true), /en chiffres/);
  assert.equal(validateSalary(String(MAX_SALARY)), '');
  assert.equal(validateSalary('0'), '');
  assert.match(validateChildren('-1'), /négatif/);
  assert.match(validateChildren('1.5'), /nombre entier/);
  assert.equal(validateChildren(''), '');
  assert.equal(validateChildren('2'), '');
});

test('un avis n’est confirmé que si Formspree renvoie un reçu', () => {
  assert.equal(isFeedbackReceipt({ next: '/thanks' }), true);
  assert.equal(isFeedbackReceipt({ ok: true }), true);
  assert.equal(isFeedbackReceipt({ ok: false, next: '/thanks' }), false);
  assert.equal(isFeedbackReceipt({ next: '/thanks', errors: [{ message: 'rejected' }] }), false);
  assert.equal(isFeedbackReceipt({}), false);
  assert.equal(isFeedbackReceipt('<html>'), false);
});
