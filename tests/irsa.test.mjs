import assert from 'node:assert/strict';
import test from 'node:test';
import { calculerCotisations, calculerDepuisNet, calculerIRSA } from '../src/irsaCalculator.ts';

function direct(brut, ostie, enfants) {
  const {cnaps, sanitaire} = calculerCotisations(brut, ostie);
  return calculerIRSA(brut, cnaps, sanitaire, enfants);
}

test('applique le minimum même quand la tranche est à 0 %, sans saut à 350 000 Ar', () => {
  for (const [base, irsaBrut] of [[349900, 0], [350000, 0], [350100, 5]]) {
    const résultat = calculerIRSA(base, 0, 0, 2);
    assert.equal(résultat.baseImposable, base);
    assert.equal(résultat.irsaBrut, irsaBrut);
    assert.equal(résultat.irsaNet, 3000);
    assert.equal(résultat.reductionEnfants, 0);
    assert.equal(résultat.ajustementMinimum, 3000 - irsaBrut);
    assert.equal(résultat.salaireNet, base - 3000);
  }
});

test('pas de retenue sans revenu ; l’arrondi n’exonère pas un salaire imposable', () => {
  assert.equal(calculerIRSA(0, 0, 0).irsaNet, 0);
  assert.equal(calculerIRSA(99, 0, 0).irsaNet, 3000);
  assert.equal(calculerDepuisNet(0, false).salaireBrut, 0);
});

test('les tranches ne perdent pas d’ariary et la réduction respecte le minimum', () => {
  const exemple = calculerIRSA(500000, 5000, 0, 2);
  assert.equal(exemple.irsaBrut, 12000);
  assert.equal(exemple.reductionEnfants, 4000);
  assert.equal(exemple.irsaNet, 8000);
  assert.equal(exemple.salaireNet, 487000);
  const réduit = calculerIRSA(420000, 0, 0, 2);
  assert.equal(réduit.irsaBrut, 4500);
  assert.equal(réduit.reductionEnfants, 1500);
  assert.equal(réduit.irsaNet, 3000);
});

test('net vers brut : la cible de 349 000 Ar inclut désormais le minimum', () => {
  assert.equal(calculerDepuisNet(349000, false).salaireBrut, 355556);
  assert.equal(calculerDepuisNet(349000, false).irsaNet, 3000);
});

for (const ostie of [false, true]) {
  test('calcule le plus petit brut près du seuil et des changements de tranche, OSTIE ' + ostie, () => {
    for (const [cible, rayon] of [[0, 1], [1, 4000], [346900, 16000], [347000, 16000], [347100, 16000], [350099, 16000], [350100, 16000], [390000, 28000], [2300000, 650000], [4200000, 1400000]]) {
      const solution = calculerDepuisNet(cible, ostie, 2);
      assert.ok(solution.salaireNet >= cible, 'cible ' + cible);
      const borne = Math.max(cible, solution.salaireBrut - rayon);
      for (let i = borne; i < solution.salaireBrut; ++i) assert.ok(direct(i, ostie, 2).salaireNet < cible, 'brut inférieur : ' + i);
    }
  });
}

test('rejette les cibles non valides', () => {
  for (const invalide of [-1, Infinity, NaN]) assert.throws(() => calculerDepuisNet(invalide, false), RangeError);
});
