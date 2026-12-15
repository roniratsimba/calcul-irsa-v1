// Barème officiel IRSA Madagascar - Loi de Finances 2026
export const BAREME_IRSA_MADAGASCAR = {
  tranches: [
    { min: 0, max: 350000, taux: 0.00, label: '0%' },
    { min: 350001, max: 400000, taux: 0.05, label: '5%' },
    { min: 400001, max: 500000, taux: 0.10, label: '10%' },
    { min: 500001, max: 600000, taux: 0.15, label: '15%' },
    { min: 600001, max: 4000000, taux: 0.20, label: '20%' },
    { min: 4000001, max: Infinity, taux: 0.25, label: '25%' }
  ],
  minimumPerception: 3000, // 3 000 Ar minimum (Loi 2026)
  reductionCharge: 2000, // 2 000 Ar par enfant à charge
  seuilReductionCharge: 350000, // Art. 01.03.19 : revenu imposable strictement supérieur
  plafondCotisations: 2400000 // Plafond pour les cotisations (2 400 000 Ar)
};

export interface IRSAResultat {
  salaireBrut: number;
  cnaps: number;
  sanitaire: number;
  baseImposable: number;
  irsaBrut: number;
  reductionEnfants: number;
  ajustementMinimum: number;
  irsaNet: number;
  salaireNet: number;
  detailTranches: Array<{
    label: string;
    min: number;
    max: number | null;
    taux: number;
    imposable: number;
    impot: number;
  }>;
}

/**
 * Calcule les cotisations CNaPS et Sanitaire avec plafond
 * @param salaireBrut - Salaire brut en Ariary
 * @param avecSanitaire - Si la cotisation sanitaire est applicable
 * @returns Objet avec les montants de cotisations
 */
export function calculerCotisations(
  salaireBrut: number,
  avecSanitaire: boolean
): { cnaps: number; sanitaire: number } {
  // Plafond pour les cotisations : 2 400 000 Ar
  const salairePlafonne = Math.min(salaireBrut, BAREME_IRSA_MADAGASCAR.plafondCotisations);
  
  const cnaps = salairePlafonne * 0.01; // 1%
  const sanitaire = avecSanitaire ? salairePlafonne * 0.01 : 0; // 1% si applicable
  
  return { cnaps, sanitaire };
}

/**
 * Calcule l'IRSA Madagascar selon le barème officiel Loi de Finances 2026
 * @param salaireBrut - Salaire brut en Ariary
 * @param cnaps - Cotisation CNaPS
 * @param sanitaire - Cotisation sanitaire/OSTIE
 * @param nombreEnfants - Nombre d'enfants à charge
 */
export function calculerIRSA(
  salaireBrut: number,
  cnaps: number,
  sanitaire: number,
  nombreEnfants: number = 0
): IRSAResultat {
  // Calcul de la base imposable brute
  const baseImposableBrute = salaireBrut - cnaps - sanitaire;
  const baseImposableBruteCalc = Math.max(0, baseImposableBrute);

  // Arrondi légal à la centaine d'Ariary inférieure (art. 01.03.10 du CGI malgache)
  // Ex: 3 957 972 Ar devient 3 957 900 Ar
  const baseImposable = Math.floor(baseImposableBruteCalc / 100) * 100;

  // Calcul de l'IRSA brut par tranches progressives
  let irsaBrut = 0;
  const detailTranches: IRSAResultat['detailTranches'] = [];

  for (const tranche of BAREME_IRSA_MADAGASCAR.tranches) {
    // Calculer la portion du revenu qui tombe dans cette tranche
    // La borne affichée est inclusive : la tranche à 5 % commence au premier ariary au-delà de 350 000.
    const trancheMin = Math.max(0, tranche.min - 1);
    const trancheMax = tranche.max === Infinity ? baseImposable : tranche.max;
    
    // Si le revenu est inférieur au minimum de la tranche, passer à la suivante
    if (baseImposable <= trancheMin) {
      detailTranches.push({
        label: tranche.label,
        min: tranche.min,
        max: tranche.max === Infinity ? null : tranche.max,
        taux: tranche.taux,
        imposable: 0,
        impot: 0
      });
      continue;
    }
    
    // Calculer le montant imposable dans cette tranche
    const montantImposable = Math.min(baseImposable, trancheMax) - trancheMin;
    const impotTranche = montantImposable * tranche.taux;

    irsaBrut += impotTranche;

    detailTranches.push({
      label: tranche.label,
      min: tranche.min,
      max: tranche.max === Infinity ? null : tranche.max,
      taux: tranche.taux,
      imposable: montantImposable,
      impot: impotTranche
    });
  }

  // Régime ordinaire : le taux de 0 % sur une tranche n'est pas une exonération.
  // Sans base taxable avant arrondi, il n'y a pas de retenue à simuler.
  const reductionTheorique = baseImposable > BAREME_IRSA_MADAGASCAR.seuilReductionCharge
    ? nombreEnfants * BAREME_IRSA_MADAGASCAR.reductionCharge
    : 0;
  const reductionEnfants = Math.min(reductionTheorique,
    Math.max(0, irsaBrut - BAREME_IRSA_MADAGASCAR.minimumPerception));
  const irsaApresReduction = irsaBrut - reductionEnfants;
  const irsaNet = baseImposableBruteCalc > 0
    ? Math.max(BAREME_IRSA_MADAGASCAR.minimumPerception, irsaApresReduction)
    : 0;
  const ajustementMinimum = irsaNet - irsaApresReduction;

  // Salaire net
  const salaireNet = salaireBrut - cnaps - sanitaire - irsaNet;

  return {
    salaireBrut,
    cnaps,
    sanitaire,
    baseImposable,
    irsaBrut,
    reductionEnfants,
    ajustementMinimum,
    irsaNet,
    salaireNet,
    detailTranches
  };
}

/**
 * Calcule le salaire brut à partir du salaire net (calcul inverse)
 * Utilise une méthode itérative pour trouver le salaire brut qui correspond au salaire net souhaité
 * @param salaireNetCible - Salaire net souhaité en Ariary
 * @param avecSanitaire - Si la cotisation sanitaire est applicable
 * @param nombreEnfants - Nombre d'enfants à charge
 * @returns Résultat du calcul avec le salaire brut trouvé
 */
export function calculerDepuisNet(
  salaireNetCible: number,
  avecSanitaire: boolean,
  nombreEnfants: number = 0
): IRSAResultat {
  if (!Number.isFinite(salaireNetCible) || salaireNetCible < 0 || salaireNetCible > Number.MAX_SAFE_INTEGER / 4) {
    throw new RangeError('Le salaire net doit être un montant valide et positif ou nul.');
  }

  const plafondBrut = 2 * Math.ceil(salaireNetCible) + 10_000;
  const calcul = (brut: number) => {
    const { cnaps, sanitaire } = calculerCotisations(brut, avecSanitaire);
    return calculerIRSA(brut, cnaps, sanitaire, nombreEnfants);
  };
  const premierVrai = (min: number, max: number, condition: (v: number) => boolean) => {
    while (min < max) {
      const milieu = min + Math.floor((max - min) / 2);
      if (condition(milieu)) max = milieu;
      else min = milieu + 1;
    }
    return min;
  };
  const borneBrut = (palier: number) => premierVrai(0, plafondBrut + 1,
    brut => brut > plafondBrut || calcul(brut).baseImposable >= palier * 100);
  const picNet = (palier: number) => calcul(borneBrut(palier + 1) - 1).salaireNet;
  const dernier = calcul(plafondBrut).baseImposable / 100;
  if (salaireNetCible === 0) return calcul(0);

  // Le net peut baisser à un arrondi, mais les maxima successifs
  // progressent : l'impôt n'augmente jamais de plus de 25 Ar par palier de 100.
  const palier = premierVrai(0, dernier, n => picNet(n) >= salaireNetCible);
  return calcul(premierVrai(borneBrut(palier), borneBrut(palier + 1) - 1,
    brut => calcul(brut).salaireNet >= salaireNetCible));
}
