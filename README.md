# Calculateur IRSA Madagascar 2026

Application web locale pour le calcul de l'Impôt sur le Revenu Salarial et Assimilés (IRSA) à Madagascar (estimation du régime ordinaire, année 2026).

## 📋 Description

Le Calculateur IRSA Madagascar est une application 100% locale qui permet de calculer rapidement et précisément l'IRSA selon le barème fiscal officiel de Madagascar pour l'année 2026. Aucune API externe ou connexion internet n'est requise pour le calcul.


## 📊 Barème Fiscal 2026

L’IRSA est calculé par tranches selon la [Loi de finances 2026](https://www.mef.gov.mg/assets/vendor/ckeditor/plugins/kcfinder/upload/files/2026/janv/LOI_n%C2%B0_2025-021_VF_LFI__2026.pdf#page=43). Le [minimum de perception de 3 000 Ar](https://cnlegis.gov.mg/uploads/L2021-027%28LFI%29-VF.pdf#page=22) s’applique séparément, même si le calcul par tranches donne zéro. Le simulateur ne traite pas les rémunérations exonérées, les régimes particuliers ni tous les paramètres de paie.

## Installation et lancement 

**Prérequis :** Node.js

1. Installer les dépendances :
   ```bash
   npm install
   ```

2. Lancer l'application :
   ```bash
   npm run dev
   ```

3. Ouvrir votre navigateur sur `http://localhost:5173`

Vérifications locales : `npm test`, `npm run lint` et `npm run build`. Les tests de calcul portent sur les règles codées, sans certifier leur conformité fiscale.

## 🛠️ Technologies utilisées

- **React 19** : Framework JavaScript pour l'interface utilisateur
- **TypeScript** : Typage statique pour plus de fiabilité
- **Tailwind CSS** : Framework CSS pour le styling moderne
- **Vite** : Build tool rapide et optimisé
- **Lucide React** : Icônes modernes et légères

## 📝 Structure du projet

```
calcul-irsa-v1/
├── src/
│   ├── App.tsx              # Composant principal avec navigation
│   ├── sections/            # Calculateur, guide et formulaire Avis
│   ├── irsaCalculator.ts    # Logique de calcul IRSA
│   ├── index.css            # Styles partagés
│   └── main.tsx             # Point d'entrée React
├── package.json              # Dépendances du projet
└── vite.config.ts           # Configuration Vite
```

## 🎯 Caractéristiques techniques

- **100% local** : Aucune appel API externe pour les calculs
- **Sans dépendance IA** : Pas de Google Gemini, OpenAI ou autres services d'IA
- **Responsive** : Adapté mobile, tablette et desktop
- **Performance** : Calcul instantané sans latence

## Sécurité et données

Les montants saisis dans le calculateur restent dans le navigateur. L’onglet Avis transmet le nom, l’adresse e-mail et le message à Formspree lors de l’envoi.

`npm run build` ajoute une politique de sécurité du contenu (CSP) au HTML produit. Elle limite les scripts à la même origine et autorise les connexions vers Formspree ainsi que les polices Google.

Les en-têtes HTTP de production, dont HSTS et la protection contre l’intégration en iframe, dépendent de l’hébergeur. La protection antispam et les limites d’envoi relèvent de la configuration Formspree.

## 📄 Licence

Ce projet est mis à disposition pour usage personnel et éducatif.

---

*Simulation indicative pour le régime ordinaire 2026.*
