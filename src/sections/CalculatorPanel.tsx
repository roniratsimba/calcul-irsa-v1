import { useState, type FormEvent } from 'react';
import { CircleAlert } from 'lucide-react';
import { track } from '@vercel/analytics';
import { validateChildren, validateSalary } from '../formValidation';
import { calculerIRSA, calculerDepuisNet, calculerCotisations, type IRSAResultat } from '../irsaCalculator';

type CalcModeType = 'brutToNet' | 'netToBrut';

export default function CalculatorPanel({ active }: { active: boolean }) {
  const [calcMode, setCalcMode] = useState<CalcModeType>('brutToNet');
  const [salaireBrut, setSalaireBrut] = useState<string>('500000');
  const [salaireNet, setSalaireNet] = useState<string>('400000');
  const [avecSanitaire, setAvecSanitaire] = useState<boolean>(true);
  const [nombreEnfants, setNombreEnfants] = useState<string>('0');
  const [resultat, setResultat] = useState<IRSAResultat | null>(null);

  const [salaireTouche, setSalaireTouche] = useState(false);
  const [enfantsTouches, setEnfantsTouches] = useState(false);
  const [salaireBadInput, setSalaireBadInput] = useState(false);
  const [enfantsBadInput, setEnfantsBadInput] = useState(false);
  const [echecCalcul, setEchecCalcul] = useState(false);
  const [erreurId, setErreurId] = useState(0);
  const [calculId, setCalculId] = useState(0);

  const handleModeChange = (mode: CalcModeType) => {
    setCalcMode(mode);
    setSalaireTouche(false);
    setSalaireBadInput(false);
    setEchecCalcul(false);
    setResultat(null);
    track('Changement_Mode_Calcul', { mode });
  };

  const montant = calcMode === 'brutToNet' ? salaireBrut : salaireNet;
  const erreurSalaire = validateSalary(montant, salaireBadInput);
  const erreurEnfants = validateChildren(nombreEnfants, enfantsBadInput);
  const afficherErreurSalaire = salaireTouche && !!erreurSalaire;
  const afficherErreurEnfants = enfantsTouches && !!erreurEnfants;

  const handleCalcul = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const salaryInput = form.elements.namedItem('salaire') as HTMLInputElement;
    const childrenInput = form.elements.namedItem('enfants') as HTMLInputElement;
    const salaryError = validateSalary(salaryInput.value, salaryInput.validity.badInput);
    const childrenError = validateChildren(childrenInput.value, childrenInput.validity.badInput);
    const valeur = Number(salaryInput.value);
    const enfantsValue = Number(childrenInput.value);
    if (salaryError || childrenError) {
      setResultat(null);
      setSalaireTouche(true);
      setEnfantsTouches(true);
      setEchecCalcul(true);
      setErreurId(id => id + 1);
      requestAnimationFrame(() => (salaryError ? salaryInput : childrenInput).focus());
      return;
    }
    setEchecCalcul(false);
    if (calcMode === 'brutToNet') {
      const { cnaps, sanitaire } = calculerCotisations(valeur, avecSanitaire);
      setResultat(calculerIRSA(valeur, cnaps, sanitaire, enfantsValue));
    } else {
      setResultat(calculerDepuisNet(valeur, avecSanitaire, enfantsValue));
    }
    setCalculId(id => id + 1);

    track('Calcul_IRSA', {
      mode: calcMode,
      avec_sanitaire: avecSanitaire,
      avec_enfants: enfantsValue > 0,
    });
  };

  const modifierSaisie = (modifier: () => void) => {
    modifier();
    setResultat(null);
    setEchecCalcul(false);
  };
  const brutSaisi = Number(salaireBrut);
  const cotisationsAffichees = calcMode === 'netToBrut'
    ? resultat
    : !erreurSalaire
      ? calculerCotisations(brutSaisi, avecSanitaire)
      : null;

  const formatAr = (num: number, round: boolean = false) => {
    const value = round ? Math.round(num) : num;
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ar';
  };

  if (!active) return null;

  return (
    <div className="content-panel">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-xl font-semibold text-accent">Calculateur IRSA</h2>

        {/* Mode Switch */}
        <div className="mode-switch">
          <button
            onClick={() => handleModeChange('brutToNet')}
            aria-pressed={calcMode === 'brutToNet'}
            className="mode-button"
          >
            Brut → Net
          </button>
          <button
            onClick={() => handleModeChange('netToBrut')}
            aria-pressed={calcMode === 'netToBrut'}
            className="mode-button"
          >
            Net → Brut
          </button>
        </div>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,.9fr)]">
        <form noValidate onSubmit={handleCalcul}>
          <div className="grid grid-cols-1 gap-3 mb-4 sm:grid-cols-2">
            {/* Salaire Input (Brut or Net based on mode) */}
            <div>
              <label className="field-label" htmlFor="irsa-salaire">
                {calcMode === 'brutToNet' ? 'Salaire Brut (Ar)' : 'Salaire Net souhaité (Ar)'}
              </label>
              <input
                id="irsa-salaire"
                name="salaire"
                type="number"
                inputMode="decimal"
                aria-invalid={afficherErreurSalaire || undefined}
                aria-describedby={afficherErreurSalaire ? 'irsa-salaire-error' : undefined}
                min="0"
                step="any"
                value={montant}
                onChange={e => {
                  const { value, validity } = e.currentTarget;
                  setSalaireBadInput(validity.badInput);
                  setSalaireTouche(true);
                  modifierSaisie(() => calcMode === 'brutToNet' ? setSalaireBrut(value) : setSalaireNet(value));
                }}
                onBlur={() => setSalaireTouche(true)}
                className="form-field"
                placeholder={calcMode === 'brutToNet' ? 'Ex: 500000' : 'Ex: 400000'}
              />
              {afficherErreurSalaire && <p id="irsa-salaire-error" className="mt-2 text-sm text-error">{erreurSalaire}</p>}
            </div>

            {/* Nombre d'enfants */}
            <div>
              <label className="field-label" htmlFor="irsa-enfants">
                Nombre d'enfants à charge
              </label>
              <input
                id="irsa-enfants"
                name="enfants"
                type="number"
                inputMode="numeric"
                aria-invalid={afficherErreurEnfants || undefined}
                aria-describedby={afficherErreurEnfants ? 'irsa-enfants-error irsa-enfants-info' : 'irsa-enfants-info'}
                value={nombreEnfants}
                onChange={e => {
                  const { value, validity } = e.currentTarget;
                  setEnfantsBadInput(validity.badInput);
                  setEnfantsTouches(true);
                  modifierSaisie(() => setNombreEnfants(value));
                }}
                onBlur={() => setEnfantsTouches(true)}
                min="0"
                className="form-field"
                placeholder="Ex: 2"
              />
              {afficherErreurEnfants && <p id="irsa-enfants-error" className="mt-2 text-sm text-error">{erreurEnfants}</p>}
              <p id="irsa-enfants-info" className="text-xs mt-1 text-secondary">Jusqu’à 2 000 Ar par enfant si la base imposable dépasse 350 000 Ar.</p>
            </div>

            <label className="calculator-option col-span-full flex cursor-pointer items-center justify-between gap-3 px-3 py-2">
              <span className="text-sm font-medium text-label">Inclure la cotisation OSTIE</span>
              <span className="relative inline-flex shrink-0 items-center">
                <input
                  type="checkbox"
                  aria-label="Inclure la cotisation sanitaire OSTIE"
                  checked={avecSanitaire}
                  onChange={(e) => modifierSaisie(() => setAvecSanitaire(e.target.checked))}
                  className="sr-only peer"
                />
                <span className="option-switch" aria-hidden="true" />
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full px-6 py-3 primary-action"
          >
            {calcMode === 'brutToNet' ? 'Calculer l\'IRSA' : 'Calculer le salaire brut'}
          </button>

          {echecCalcul && (erreurSalaire || erreurEnfants) && (
            <div key={erreurId} role="alert" className="irsa-form-error text-error">
              <CircleAlert aria-hidden="true" size={20} className="shrink-0" />
              <p>{erreurSalaire && erreurEnfants ? 'Vérifiez le salaire et le nombre d’enfants pour lancer le calcul.' :
                erreurSalaire ? 'Vérifiez le salaire pour lancer le calcul.' : 'Vérifiez le nombre d’enfants pour lancer le calcul.'}</p>
            </div>
          )}
        </form>

        <section aria-label="Estimation de salaire" className="min-w-0">
          {resultat ? (
            <div className="result-highlight !p-4 lg:!p-6" role="status">
              <div className="text-center">
                <p className="text-blue-100 text-sm font-medium mb-2">
                  {calcMode === 'brutToNet' ? 'Salaire net estimé' : 'Salaire brut estimé'}
                </p>
                <p key={calculId} className="irsa-result-pop text-3xl sm:text-4xl md:text-5xl font-bold text-white tabular-nums wrap-anywhere">{formatAr(calcMode === 'brutToNet' ? resultat.salaireNet : resultat.salaireBrut)}</p>
                <p className="text-blue-100 text-xs mt-2">{calcMode === 'brutToNet' ? 'Après déductions et impôts' : 'Brut estimé pour atteindre le net souhaité'}</p>
              </div>
            </div>
          ) : (
            <div className="result-card border-dashed">
              <p className="text-xs font-semibold uppercase tracking-wide text-secondary">Estimation IRSA • 2026</p>
              <h3 className="mt-2 text-lg font-semibold text-main">{calcMode === 'brutToNet' ? 'Salaire net estimé' : 'Salaire brut estimé'}</h3>
              <p aria-hidden="true" className="mt-2 text-3xl font-bold text-accent-value">— Ar</p>
              <p className="mt-2 text-sm text-secondary">Lancez le calcul pour afficher le montant et le détail des déductions.</p>
            </div>
          )}
          <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
            <div className="result-card !p-3">
              <dt className="text-secondary">CNaPS</dt>
              <dd className="mt-1 font-semibold tabular-nums text-main">{cotisationsAffichees ? formatAr(cotisationsAffichees.cnaps, true) : 'Après calcul'}</dd>
            </div>
            <div className="result-card !p-3">
              <dt className="text-secondary">OSTIE</dt>
              <dd className="mt-1 font-semibold tabular-nums text-main">{!avecSanitaire ? '0 Ar' : cotisationsAffichees ? formatAr(cotisationsAffichees.sanitaire, true) : 'Après calcul'}</dd>
            </div>
          </dl>
        </section>
      </div>

      {resultat && (
        <div className="mt-8 space-y-6">
          <h3 className="text-xl font-semibold text-accent">Détails de l’estimation</h3>
          {/* Résumé des montants clés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="result-card">
              <p className="text-xs font-medium uppercase tracking-wider mb-2 text-secondary">Base Imposable</p>
              <p className="text-2xl font-bold text-main">{formatAr(resultat.baseImposable)}</p>
              <p className="text-xs mt-1 text-secondary">Arrondi à la centaine inf.</p>
            </div>
            <div className="result-card">
              <p className="text-xs font-medium uppercase tracking-wider mb-2 text-secondary">IRSA Brut</p>
              <p className="text-2xl font-bold text-main">{formatAr(resultat.irsaBrut)}</p>
              <p className="text-xs mt-1 text-secondary">Avant réduction famille</p>
            </div>
            <div className="result-card">
              <p className="text-xs font-medium uppercase tracking-wider mb-2 text-secondary">IRSA Net</p>
              <p className="text-2xl font-bold text-total">{formatAr(resultat.irsaNet)}</p>
              <p className="text-xs mt-1 text-secondary">À payer</p>
            </div>
          </div>

          {/* Détail du calcul */}
          <div className="result-card">
            <h4 className="text-lg font-semibold mb-4 text-label">Détail du calcul</h4>
            <div className="space-y-3">
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">Salaire Brut</span>
                <span className="font-semibold text-main">{formatAr(resultat.salaireBrut)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">- Cotisation CNaPS (1%)</span>
                <span className="font-semibold text-deduction">-{formatAr(resultat.cnaps)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">- Cotisation Sanitaire (1%)</span>
                <span className="font-semibold text-deduction">-{formatAr(resultat.sanitaire)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">= Base Imposable (arrondie)</span>
                <span className="font-semibold text-accent-value">{formatAr(resultat.baseImposable)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">IRSA Brut (progressif)</span>
                <span className="font-semibold text-tax">{formatAr(resultat.irsaBrut)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">Réduction enfants appliquée</span>
                <span className="font-semibold text-reduction">{resultat.reductionEnfants > 0 ? '−' : ''}{formatAr(resultat.reductionEnfants)}</span>
              </div>
              {resultat.ajustementMinimum > 0 && (
                <div className="result-row border-b border-border-subtle">
                  <span className="text-secondary">Majoration au minimum de perception</span>
                  <span className="font-semibold text-tax">+{formatAr(resultat.ajustementMinimum)}</span>
                </div>
              )}
              <div className="result-row border-b border-border-subtle">
                <span className="text-secondary">= IRSA Net</span>
                <span className="font-semibold text-total">{formatAr(resultat.irsaNet)}</span>
              </div>
              <div className="result-row">
                <span className="font-semibold text-label">Salaire Net Final</span>
                <span className="font-bold text-xl text-main">{formatAr(resultat.salaireNet)}</span>
              </div>
            </div>
          </div>

          {/* Détail des tranches */}
          <div className="result-card">
            <h4 className="text-lg font-semibold mb-4 text-label">Détail par tranches</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b table-divider">
                    <th className="text-left py-3 px-2 sm:px-4 font-semibold text-secondary">Tranche</th>
                    <th className="text-right py-3 px-2 sm:px-4 font-semibold text-secondary">Taux</th>
                    <th className="text-right py-3 px-2 sm:px-4 font-semibold text-secondary">Imposable</th>
                    <th className="text-right py-3 px-2 sm:px-4 font-semibold text-secondary">Impôt</th>
                  </tr>
                </thead>
                <tbody>
                  {resultat.detailTranches.map((tranche, idx) => (
                    <tr key={idx} className="border-b table-row-divider table-row-hover transition-colors">
                      <td className="py-3 px-2 sm:px-4 text-label">{tranche.label}</td>
                      <td className="py-3 px-2 sm:px-4 text-right font-medium text-label">{(tranche.taux * 100).toFixed(0)}%</td>
                      <td className="py-3 px-2 sm:px-4 text-right text-label">{formatAr(tranche.imposable, true)}</td>
                      <td className="py-3 px-2 sm:px-4 text-right font-semibold text-accent-value">{formatAr(tranche.impot, true)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
