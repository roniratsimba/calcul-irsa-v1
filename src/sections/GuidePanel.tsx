export default function GuidePanel({ isDarkMode }: { isDarkMode: boolean }) {
  return (
    <div className={`${isDarkMode ? 'bg-slate-800/50 backdrop-blur-sm border border-slate-700/50' : 'bg-white/80 backdrop-blur-sm border border-slate-200/50'} rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl`}>
      <h2 className={`text-2xl font-bold mb-6 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Infos & Guide IRSA 2026</h2>

      <div className="space-y-8">
        {/* Welcome Section */}
        <div className={`p-6 rounded-xl ${isDarkMode ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'}`}>
          <h3 className={`text-xl font-semibold mb-3 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Bienvenue !</h3>
          <p className={`text-sm leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Ce guide vous accompagne dans la compréhension et le calcul de l'IRSA (Impôt sur le Revenu des Salaires et Assimilés) à Madagascar. 
            Conforme à la Loi de Finances 2026, il présente le nouveau barème progressif, les règles de calcul officielles, 
            et les nouveautés de cette année. Utilisez le calculateur pour obtenir instantanément votre IRSA net à payer.
          </p>
        </div>
        {/* Barème fiscal */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Barème Fiscal Progressif (Loi de Finances 2026)</h3>
          <div className={`rounded-xl overflow-hidden ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
            <table className="w-full">
              <thead>
                <tr className={isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}>
                  <th className={`text-left py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Tranche</th>
                  <th className={`text-right py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Taux</th>
                </tr>
              </thead>
              <tbody>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>0 à 350 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-emerald-500`}>0%</td>
                </tr>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>350 001 à 400 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-amber-500`}>5%</td>
                </tr>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>400 001 à 500 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-amber-500`}>10%</td>
                </tr>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>500 001 à 600 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-amber-500`}>15%</td>
                </tr>
                <tr className={`border-b ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>600 001 à 4 000 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-orange-500`}>20%</td>
                </tr>
                <tr>
                  <td className={`py-3 px-2 sm:px-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Au-delà de 4 000 000 Ar</td>
                  <td className={`py-3 px-2 sm:px-4 text-right font-semibold text-red-500`}>25%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Règles de calcul */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Règles de Calcul</h3>
          <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>1. Base Imposable</h4>
              <p className="text-sm">La base imposable est calculée en déduisant du salaire brut les cotisations salariales obligatoires (CNaPS 1% et, si applicable, OSTIE 1%). Les cotisations sont plafonnées à 2 400 000 Ar de salaire brut.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>2. Arrondi Légal</h4>
              <p className="text-sm">La base imposable obtenue est obligatoirement arrondie à la centaine d'Ariary inférieure. Exemple : 450 175 Ar devient 450 100 Ar. Cette règle est conforme aux dispositions fiscales malgaches.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>3. Impôt Progressif par Tranches</h4>
              <p className="text-sm">L'IRSA est calculé selon un barème progressif : chaque tranche de revenu est taxée à un taux différent. Les tranches s'appliquent successivement. Par exemple, un revenu de 500 000 Ar sera taxé à 0% sur les premiers 350 000 Ar, à 5% sur les 50 000 Ar suivants, et à 10% sur les 100 000 Ar restants.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>4. Minimum de Perception</h4>
              <p className="text-sm">L'impôt calculé ne peut jamais être inférieur à 3 000 Ar (relèvement de 2 000 Ar en 2026), sauf si le salaire imposable est strictement inférieur ou égal au seuil d'exonération de 350 000 Ar (auquel cas l'impôt est de 0 Ar).</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>5. Réduction pour Charges de Famille</h4>
              <p className="text-sm">Une réduction de 2 000 Ar par enfant à charge est appliquée sur l'impôt brut. Attention : même après réduction, l'IRSA net final ne peut pas descendre en dessous du minimum légal de 3 000 Ar. Cette réduction s'applique aux enfants à charge légalement reconnus (jusqu'à 21 ans ou étudiants jusqu'à 25 ans).</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>6. Plafond des Cotisations</h4>
              <p className="text-sm">Les cotisations CNaPS et OSTIE sont calculées sur la base du salaire brut plafonné à 2 400 000 Ar. Au-delà de ce montant, aucune cotisation supplémentaire n'est due. Ce plafond s'applique mensuellement.</p>
            </div>
          </div>
        </div>

        {/* Nouveautés 2026 */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Nouveautés de la Loi de Finances 2026</h3>
          <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-blue-500/10 border border-blue-500/30' : 'bg-blue-50 border border-blue-200'}`}>
            <ul className={`space-y-2 text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>Introduction d'une nouvelle tranche à 25% pour les revenus supérieurs à 4 000 000 Ar, visant à renforcer la progressivité de l'impôt.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>Relèvement du minimum de perception de 2 000 Ar à 3 000 Ar pour adapter le seuil minimum à l'inflation.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>Maintien de la réduction pour charges de famille à 2 000 Ar par enfant, soutenant ainsi les familles.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>Confirmation du plafond de cotisations à 2 400 000 Ar pour les régimes de sécurité sociale.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Exemples de calcul */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Exemples de Calcul</h3>
          <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>Exemple 1 : Salaire de 500 000 Ar (sans enfant)</h4>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Salaire brut : 500 000 Ar</li>
                <li>• CNaPS (1%) : -5 000 Ar</li>
                <li>• Base imposable : 495 000 Ar → 495 000 Ar (arrondi)</li>
                <li>• IRSA brut : (350 000 × 0%) + (50 000 × 5%) + (95 000 × 10%) = 12 000 Ar</li>
                <li>• IRSA net : 12 000 Ar (pas de réduction)</li>
                <li>• Salaire net : 500 000 - 5 000 - 12 000 = 483 000 Ar</li>
              </ul>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-emerald-300' : 'text-emerald-700'}`}>Exemple 2 : Salaire de 500 000 Ar (avec 2 enfants)</h4>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Salaire brut : 500 000 Ar</li>
                <li>• CNaPS (1%) : -5 000 Ar</li>
                <li>• Base imposable : 495 000 Ar</li>
                <li>• IRSA brut : 12 000 Ar</li>
                <li>• Réduction famille : -4 000 Ar (2 × 2 000)</li>
                <li>• IRSA net : 8 000 Ar</li>
                <li>• Salaire net : 500 000 - 5 000 - 8 000 = 487 000 Ar</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Foire aux questions */}
        <div>
          <h3 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>Questions Fréquentes</h3>
          <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Qu'est-ce que l'IRSA ?</h4>
              <p className="text-sm">L'IRSA (Impôt sur le Revenu Salarial et Assimilés) est un impôt progressif prélevé à la source sur les salaires et revenus assimilés à Madagascar. Il est calculé mensuellement par l'employeur.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Qui est exonéré d'IRSA ?</h4>
              <p className="text-sm">Les salariés dont la base imposable mensuelle est inférieure ou égale à 350 000 Ar sont exonérés d'IRSA et ne paient aucun impôt sur le revenu.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>Comment déclarer ses enfants à charge ?</h4>
              <p className="text-sm">Les enfants à charge doivent être déclarés auprès de l'employeur avec les justificatifs nécessaires (acte de naissance, certificat de scolarité pour les étudiants). La réduction s'applique dès le mois suivant la déclaration.</p>
            </div>
            <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-50'}`}>
              <h4 className={`font-semibold mb-2 ${isDarkMode ? 'text-blue-300' : 'text-blue-700'}`}>La cotisation OSTIE est-elle obligatoire ?</h4>
              <p className="text-sm">La cotisation OSTIE (Organisation Sociale de Travail Indépendant et des Entreprises) est obligatoire pour les salariés du secteur privé. Elle est facultative pour certains régimes spécifiques. Vérifiez votre contrat de travail.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
