import { useState } from 'react';
import { calculerIRSA, calculerDepuisNet, calculerCotisations, type IRSAResultat } from '../irsaCalculator';

type CalcModeType = 'brutToNet' | 'netToBrut';

export default function CalculatorPanel({ isDarkMode, active }: { isDarkMode: boolean; active: boolean }) {
  const [calcMode, setCalcMode] = useState<CalcModeType>('brutToNet');
  const [salaireBrut, setSalaireBrut] = useState<string>('500000');
  const [salaireNet, setSalaireNet] = useState<string>('400000');
  const [avecSanitaire, setAvecSanitaire] = useState<boolean>(true);
  const [nombreEnfants, setNombreEnfants] = useState<string>('0');
  const [resultat, setResultat] = useState<IRSAResultat | null>(null);

  const handleCalcul = () => {
    const brutValue = parseFloat(salaireBrut) || 0;
    const netValue = parseFloat(salaireNet) || 0;
    const enfantsValue = parseInt(nombreEnfants) || 0;
    
    if (calcMode === 'brutToNet') {
      const cotisations = calculerCotisations(brutValue, avecSanitaire);
      const result = calculerIRSA(brutValue, cotisations.cnaps, cotisations.sanitaire, enfantsValue);
      setResultat(result);
    } else {
      const result = calculerDepuisNet(netValue, avecSanitaire, enfantsValue);
      setResultat(result);
    }
  };

  const formatAr = (num: number, round: boolean = false) => {
    const value = round ? Math.round(num) : num;
    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Ar';
  };

  if (!active) return null;

  return (
    <div className={`${isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700/50' : 'bg-white/80 backdrop-blur-sm border border-slate-200/50'} rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl`}>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Calculateur IRSA</h2>

        {/* Mode Switch */}
        <div className={`mt-4 md:mt-0 inline-flex p-1 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-100'}`}>
          <button
            onClick={() => {
              setCalcMode('brutToNet');
              setResultat(null);
            }}
            aria-pressed={calcMode === 'brutToNet'}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              calcMode === 'brutToNet'
                ? 'bg-blue-700 text-white shadow-md'
                : isDarkMode
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Brut → Net
          </button>
          <button
            onClick={() => {
              setCalcMode('netToBrut');
              setResultat(null);
            }}
            aria-pressed={calcMode === 'netToBrut'}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              calcMode === 'netToBrut'
                ? 'bg-blue-700 text-white shadow-md'
                : isDarkMode
                ? 'text-slate-400 hover:text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Net → Brut
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Salaire Input (Brut or Net based on mode) */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            {calcMode === 'brutToNet' ? 'Salaire Brut (Ar)' : 'Salaire Net souhaité (Ar)'}
          </label>
          <input
            type="number"
            value={calcMode === 'brutToNet' ? salaireBrut : salaireNet}
            onChange={(e) => calcMode === 'brutToNet' ? setSalaireBrut(e.target.value) : setSalaireNet(e.target.value)}
            className={`w-full border px-4 py-3 ${isDarkMode ? 'bg-slate-900/50 border-slate-600 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
            placeholder={calcMode === 'brutToNet' ? 'Ex: 500000' : 'Ex: 400000'}
          />
        </div>

        {/* Nombre d'enfants */}
        <div>
          <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Nombre d'enfants à charge
          </label>
          <input
            type="number"
            value={nombreEnfants}
            onChange={(e) => setNombreEnfants(e.target.value)}
            min="0"
            className={`w-full border px-4 py-3 ${isDarkMode ? 'bg-slate-900/50 border-slate-600 text-white placeholder-slate-500' : 'bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-400'} rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
            placeholder="Ex: 2"
          />
          <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Réduction de 2 000 Ar par enfant</p>
        </div>

        {/* Cotisation CNaPS */}
        <div className="md:col-span-2">
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className={`font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Cotisation CNaPS</p>
                <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>1% du salaire brut (obligatoire, plafonné à 2 400 000 Ar)</p>
              </div>
              <span className={`font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                {formatAr(calculerCotisations(calcMode === 'brutToNet' ? parseFloat(salaireBrut) || 0 : (parseFloat(salaireNet) || 0) * 1.2, true).cnaps)}
              </span>
            </div>
          </div>
        </div>

        {/* Cotisation Sanitaire */}
        <div className="md:col-span-2">
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-slate-50 border border-slate-200'}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Cotisation Sanitaire (OSTIE)</p>
                <p className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>1% du salaire brut (optionnel, plafonné à 2 400 000 Ar)</p>
              </div>
              <div className="flex shrink-0 items-center justify-between gap-4">
                <span className={`font-bold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                  {avecSanitaire ? formatAr(calculerCotisations(calcMode === 'brutToNet' ? parseFloat(salaireBrut) || 0 : (parseFloat(salaireNet) || 0) * 1.2, true).sanitaire) : '0 Ar'}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    aria-label="Inclure la cotisation sanitaire OSTIE"
                    checked={avecSanitaire}
                    onChange={(e) => setAvecSanitaire(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={handleCalcul}
        className="w-full px-6 py-4 primary-action"
      >
        {calcMode === 'brutToNet' ? 'Calculer l\'IRSA' : 'Calculer le salaire brut'}
      </button>

      {/* Résultats */}
      {resultat && (
        <div className="mt-10 space-y-8">
          <h3 className={`text-2xl font-bold ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Résultat du calcul</h3>

          {/* Carte principale - Salaire Net */}
          <div className={`bg-blue-700 rounded-2xl p-4 sm:p-8 shadow-2xl`}>
            <div className="text-center">
              <p className="text-blue-100 text-sm font-medium mb-2">
                {calcMode === 'brutToNet' ? 'Salaire Net Final' : 'Salaire Brut Calculé'}
              </p>
              <p className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tabular-nums wrap-anywhere">{formatAr(calcMode === 'brutToNet' ? resultat.salaireNet : resultat.salaireBrut)}</p>
              <p className="text-blue-100 text-xs mt-2">Après déductions et impôts</p>
            </div>
          </div>

          {/* Résumé des montants clés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className={`rounded-xl p-4 sm:p-6 ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-white border border-slate-200'} shadow-lg`}>
              <p className={`text-xs font-medium uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Base Imposable</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{formatAr(resultat.baseImposable)}</p>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Arrondi à la centaine inf.</p>
            </div>
            <div className={`rounded-xl p-4 sm:p-6 ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-white border border-slate-200'} shadow-lg`}>
              <p className={`text-xs font-medium uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>IRSA Brut</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{formatAr(resultat.irsaBrut)}</p>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Avant réduction famille</p>
            </div>
            <div className={`rounded-xl p-4 sm:p-6 ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-white border border-slate-200'} shadow-lg`}>
              <p className={`text-xs font-medium uppercase tracking-wider mb-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>IRSA Net</p>
              <p className={`text-2xl font-bold ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{formatAr(resultat.irsaNet)}</p>
              <p className={`text-xs mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>À payer</p>
            </div>
          </div>

          {/* Détail du calcul */}
          <div className={`rounded-xl p-4 sm:p-6 ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-white border border-slate-200'} shadow-lg`}>
            <h4 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Détail du calcul</h4>
            <div className="space-y-3">
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>Salaire Brut</span>
                <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{formatAr(resultat.salaireBrut)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>- Cotisation CNaPS (1%)</span>
                <span className={`font-semibold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>-{formatAr(resultat.cnaps)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>- Cotisation Sanitaire (1%)</span>
                <span className={`font-semibold ${isDarkMode ? 'text-red-400' : 'text-red-600'}`}>-{formatAr(resultat.sanitaire)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>= Base Imposable (arrondie)</span>
                <span className={`font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{formatAr(resultat.baseImposable)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>IRSA Brut (progressif)</span>
                <span className={`font-semibold ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>{formatAr(resultat.irsaBrut)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>- Réduction enfants ({nombreEnfants} × 2 000 Ar)</span>
                <span className={`font-semibold ${isDarkMode ? 'text-green-400' : 'text-green-600'}`}>-{formatAr(resultat.reductionEnfants)}</span>
              </div>
              <div className="result-row border-b border-border-subtle">
                <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>= IRSA Net</span>
                <span className={`font-semibold ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>{formatAr(resultat.irsaNet)}</span>
              </div>
              <div className="result-row">
                <span className={`font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Salaire Net Final</span>
                <span className={`font-bold text-xl ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{formatAr(resultat.salaireNet)}</span>
              </div>
            </div>
          </div>

          {/* Détail des tranches */}
          <div className={`rounded-xl p-4 sm:p-6 ${isDarkMode ? 'bg-slate-900/50 border border-slate-700' : 'bg-white border border-slate-200'} shadow-lg`}>
            <h4 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Détail par tranches</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <th className={`text-left py-3 px-2 sm:px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Tranche</th>
                    <th className={`text-right py-3 px-2 sm:px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Taux</th>
                    <th className={`text-right py-3 px-2 sm:px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Imposable</th>
                    <th className={`text-right py-3 px-2 sm:px-4 font-semibold ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Impôt</th>
                  </tr>
                </thead>
                <tbody>
                  {resultat.detailTranches.map((tranche, idx) => (
                    <tr key={idx} className={`border-b ${isDarkMode ? 'border-slate-800' : 'border-slate-100'} ${isDarkMode ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'} transition-colors`}>
                      <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{tranche.label}</td>
                      <td className={`py-3 px-2 sm:px-4 text-right font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{(tranche.taux * 100).toFixed(0)}%</td>
                      <td className={`py-3 px-2 sm:px-4 text-right ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>{formatAr(tranche.imposable, true)}</td>
                      <td className={`py-3 px-2 sm:px-4 text-right font-semibold ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>{formatAr(tranche.impot, true)}</td>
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
