import assert from 'node:assert/strict';
import test from 'node:test';
import { calculerCotisations, calculerDepuisNet, calculerIRSA } from '../src/irsaCalculator.ts';

function direct(brut, ostie, enfants) {
  const {cnaps, sanitaire} = calculerCotisations(brut, ostie);
  return calculerIRSA(brut, cnaps, sanitaire, enfants);
}

test('retient le premier brut suffisant avant le minimum de perception', () => {
  assert.ok(direct(353600, false, 0).salaireNet > direct(353637, false, 0).salaireNet);
  assert.equal(calculerDepuisNet(349000, false).salaireBrut, 352526);
});

for (const ostie of [false, true]) {
  test('calcule le plus petit brut autour du saut et des tranches, OSTIE ' + ostie, () => {
    for (const [cible, rayon] of [[0, 1], [350099, 16000], [350100, 16000], [390000, 28000], [2300000, 650000], [4200000, 1400000]]) {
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
