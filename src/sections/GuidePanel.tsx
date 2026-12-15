export default function GuidePanel() {
  return (
    <div className="content-panel">
      <h2 className="section-title">Infos & Guide IRSA 2026</h2>

      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="p-6 rounded-xl guide-callout">
          <h3 className="text-xl font-semibold mb-3 text-accent">Bienvenue !</h3>
          <p className="text-sm leading-relaxed text-secondary">
            Ce guide vous accompagne dans la compréhension et le calcul de l'IRSA (Impôt sur le Revenu des Salaires et Assimilés) à Madagascar. 
            Le simulateur estime l’IRSA 2026 sur un salaire mensuel relevant du régime ordinaire. Il ne gère pas les rémunérations exonérées ni les régimes particuliers.
          </p>
        </div>
        {/* Barème fiscal */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-label">Barème Fiscal Progressif (Loi de Finances 2026)</h3>
          <div className="rounded-xl overflow-hidden table-surface">
            <table className="w-full">
              <thead>
                <tr className="table-heading">
                  <th className="text-left py-3 px-2 sm:px-4 text-label">Tranche</th>
                  <th className="text-right py-3 px-2 sm:px-4 text-label">Taux</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b table-divider">
                  <td className="py-3 px-2 sm:px-4 text-label">0 à 350 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-emerald-500">0%</td>
                </tr>
                <tr className="border-b table-divider">
                  <td className="py-3 px-2 sm:px-4 text-label">350 001 à 400 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-amber-500">5%</td>
                </tr>
                <tr className="border-b table-divider">
                  <td className="py-3 px-2 sm:px-4 text-label">400 001 à 500 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-amber-500">10%</td>
                </tr>
                <tr className="border-b table-divider">
                  <td className="py-3 px-2 sm:px-4 text-label">500 001 à 600 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-amber-500">15%</td>
                </tr>
                <tr className="border-b table-divider">
                  <td className="py-3 px-2 sm:px-4 text-label">600 001 à 4 000 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-orange-500">20%</td>
                </tr>
                <tr>
                  <td className="py-3 px-2 sm:px-4 text-label">Au-delà de 4 000 000 Ar</td>
                  <td className="py-3 px-2 sm:px-4 text-right font-semibold text-red-500">25%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Règles de calcul */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-label">Règles de Calcul</h3>
          <div className="space-y-4 text-secondary">
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">1. Base Imposable</h4>
              <p className="text-sm">La base imposable est calculée en déduisant du salaire brut les cotisations salariales obligatoires (CNaPS 1% et, si applicable, OSTIE 1%). Pour cette estimation, le simulateur utilise un plafond de 2 400 000 Ar.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">2. Arrondi Légal</h4>
              <p className="text-sm">La base imposable obtenue est obligatoirement arrondie à la centaine d'Ariary inférieure. Exemple : 450 175 Ar devient 450 100 Ar. Cette règle est conforme aux dispositions fiscales malgaches.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">3. Impôt Progressif par Tranches</h4>
              <p className="text-sm">L'IRSA est calculé selon un barème progressif : chaque tranche de revenu est taxée à un taux différent. Les tranches s'appliquent successivement. Par exemple, un revenu de 500 000 Ar sera taxé à 0% sur les premiers 350 000 Ar, à 5% sur les 50 000 Ar suivants, et à 10% sur les 100 000 Ar restants.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">4. Minimum de Perception</h4>
              <p className="text-sm">Pour un salaire imposable au régime ordinaire, le minimum mensuel est de 3 000 Ar, même lorsque le calcul par tranches donne 0 Ar. Par exemple, pour une base imposable de 350 000 Ar, le barème donne 0 Ar, mais la retenue estimée est de 3 000 Ar.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">5. Réduction pour Charges de Famille</h4>
              <p className="text-sm">Pour une base imposable supérieure à 350 000 Ar, le simulateur applique jusqu’à 2 000 Ar par enfant à charge. La réduction ne peut pas ramener la retenue sous 3 000 Ar.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">6. Plafond des Cotisations</h4>
              <p className="text-sm">Le simulateur retient le même plafond mensuel de 2 400 000 Ar pour la CNaPS et l’OSTIE. Vérifiez les paramètres de votre régime avant d’utiliser le résultat pour la paie.</p>
            </div>
          </div>
        </div>

        {/* Nouveautés 2026 */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-label">Nouveautés de la Loi de Finances 2026</h3>
          <div className="p-4 rounded-xl guide-callout">
            <ul className="space-y-2 text-sm text-secondary">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>Introduction d'une nouvelle tranche à 25% pour les revenus supérieurs à 4 000 000 Ar, visant à renforcer la progressivité de l'impôt.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <a className="text-accent underline underline-offset-2" href="https://www.mef.gov.mg/assets/vendor/ckeditor/plugins/kcfinder/upload/files/2026/janv/LOI_n%C2%B0_2025-021_VF_LFI__2026.pdf#page=43">Consulter le barème dans la Loi de finances 2026</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Exemples de calcul */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-label">Exemples de Calcul</h3>
          <div className="space-y-4 text-secondary">
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-success">Exemple 1 : Salaire de 500 000 Ar (sans enfant)</h4>
              <ul className="text-sm space-y-1 mt-2">
                <li>• Salaire brut : 500 000 Ar</li>
                <li>• CNaPS (1%) : -5 000 Ar</li>
                <li>• Base imposable : 495 000 Ar → 495 000 Ar (arrondi)</li>
                <li>• IRSA brut : (350 000 × 0%) + (50 000 × 5%) + (95 000 × 10%) = 12 000 Ar</li>
                <li>• IRSA net : 12 000 Ar (pas de réduction)</li>
                <li>• Salaire net : 500 000 - 5 000 - 12 000 = 483 000 Ar</li>
              </ul>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-success">Exemple 2 : Salaire de 500 000 Ar (avec 2 enfants)</h4>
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
          <h3 className="text-xl font-semibold mb-4 text-label">Questions Fréquentes</h3>
          <div className="space-y-4 text-secondary">
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">Qu'est-ce que l'IRSA ?</h4>
              <p className="text-sm">L'IRSA (Impôt sur le Revenu Salarial et Assimilés) est un impôt progressif prélevé à la source sur les salaires et revenus assimilés à Madagascar. Il est calculé mensuellement par l'employeur.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">Une tranche à 0 % signifie-t-elle qu’il n’y a rien à payer ?</h4>
              <p className="text-sm">Non. Le taux à 0 % concerne le calcul par tranches. Pour un revenu imposable au régime ordinaire, le minimum de perception s’applique séparément. Les exonérations prévues par la loi ne sont pas traitées dans ce simulateur.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">Comment déclarer ses enfants à charge ?</h4>
              <p className="text-sm">Les enfants à charge doivent être déclarés auprès de l'employeur avec les justificatifs nécessaires (acte de naissance, certificat de scolarité pour les étudiants). La réduction s'applique dès le mois suivant la déclaration.</p>
            </div>
            <div className="guide-note">
              <h4 className="font-semibold mb-2 text-accent">La cotisation OSTIE est-elle obligatoire ?</h4>
              <p className="text-sm">La cotisation OSTIE (Organisation Sociale de Travail Indépendant et des Entreprises) est obligatoire pour les salariés du secteur privé. Elle est facultative pour certains régimes spécifiques. Vérifiez votre contrat de travail.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
