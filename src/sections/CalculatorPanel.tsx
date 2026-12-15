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

      <form noValidate onSubmit={handleCalcul}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
            <p id="irsa-enfants-info" className="text-xs mt-1 text-secondary">Réduction de 2 000 Ar par enfant</p>
          </div>

          {/* Cotisation CNaPS */}
          <div className="md:col-span-2">
            <div className="calculator-option">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-medium text-label">Cotisation CNaPS</p>
                  <p className="text-sm text-secondary">1% du salaire brut (obligatoire, plafonné à 2 400 000 Ar)</p>
                </div>
                <span className="font-bold text-accent-value">
                  {cotisationsAffichees ? formatAr(cotisationsAffichees.cnaps, true) : 'Après calcul'}
                </span>
              </div>
            </div>
          </div>

          {/* Cotisation Sanitaire */}
          <div className="md:col-span-2">
            <div className="calculator-option">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-label">Cotisation Sanitaire (OSTIE)</p>
                  <p className="text-sm text-secondary">1% du salaire brut (optionnel, plafonné à 2 400 000 Ar)</p>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-4">
                  <span className="font-bold text-accent-value">
                    {!avecSanitaire ? '0 Ar' : cotisationsAffichees ? formatAr(cotisationsAffichees.sanitaire, true) : 'Après calcul'}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      aria-label="Inclure la cotisation sanitaire OSTIE"
                      checked={avecSanitaire}
                      onChange={(e) => modifierSaisie(() => setAvecSanitaire(e.target.checked))}
                      className="sr-only peer"
                    />
                    <span className="option-switch" aria-hidden="true" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-4 primary-action"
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

      {/* Résultats */}
      {resultat && (
        <div className="mt-10 space-y-8">
          <h3 className="text-2xl font-bold text-accent">Résultat du calcul</h3>

          {/* Carte principale - Salaire Net */}
          <div className="result-highlight" role="status">
            <div className="text-center">
              <p className="text-blue-100 text-sm font-medium mb-2">
                {calcMode === 'brutToNet' ? 'Salaire Net Final' : 'Salaire Brut Calculé'}
              </p>
              <p key={calculId} className="irsa-result-pop text-3xl sm:text-4xl md:text-5xl font-bold text-white tabular-nums wrap-anywhere">{formatAr(calcMode === 'brutToNet' ? resultat.salaireNet : resultat.salaireBrut)}</p>
              <p className="text-blue-100 text-xs mt-2">{calcMode === 'brutToNet' ? 'Après déductions et impôts' : 'Brut estimé pour atteindre le net souhaité'}</p>
            </div>
          </div>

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
                <span className="text-secondary">- Réduction enfants ({nombreEnfants} × 2 000 Ar)</span>
                <span className="font-semibold text-reduction">-{formatAr(resultat.reductionEnfants)}</span>
              </div>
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
