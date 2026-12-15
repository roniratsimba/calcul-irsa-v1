import { useState } from 'react';
import { Calculator, Info, MessageSquare, Moon, Sun } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import CalculatorPanel from './sections/CalculatorPanel';
import GuidePanel from './sections/GuidePanel';
import FeedbackPanel from './sections/FeedbackPanel';

const FISCAL_NOTE = 'Conforme à la Loi de Finances 2026';

type TabType = 'calculator' | 'guide' | 'feedback';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('calculator');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  return (
    <div className={isDarkMode ? 'app-shell' : 'app-shell light-mode'}>
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="relative mb-6 pr-14 text-left sm:pl-14 sm:text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-main mb-4">
            Calculateur IRSA Madagascar
          </h1>
          <p className="text-sm md:text-base text-secondary">
            <span className="irsa-shimmer-text">
              {FISCAL_NOTE}
              <span aria-hidden="true" className="irsa-shimmer-sweep">{FISCAL_NOTE}</span>
            </span>
          </p>
          {/* Theme Toggle */}
          <div className="absolute top-0 right-0">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="theme-button"
              aria-label={isDarkMode ? "Activer le mode clair" : "Activer le mode sombre"}
              title={isDarkMode ? "Mode clair" : "Mode sombre"}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Navigation principale" className="app-navigation">
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('calculator')}
              aria-pressed={activeTab === 'calculator'}
              className="navigation-button"
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Calculateur IRSA</span>
              <span className="sm:hidden">Calculateur</span>
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              aria-pressed={activeTab === 'guide'}
              className="navigation-button"
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">Infos & Guide 2026</span>
              <span className="sm:hidden">Guide</span>
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              aria-pressed={activeTab === 'feedback'}
              className="navigation-button"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Avis</span>
            </button>
          </div>
        </nav>

        {/* Content */}
        <main className="mb-20">
          <CalculatorPanel active={activeTab === 'calculator'} />

          {activeTab === 'guide' && <GuidePanel />}

          <FeedbackPanel active={activeTab === 'feedback'} />
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <div className="container mx-auto px-4">
            <p>© 2026 Roni Ratsimbazafy • Calculateur IRSA Madagascar v1.0</p>
            <p className="mt-2 text-xs">
              Cet outil est fourni à titre indicatif. Les résultats sont conformes à la Loi de Finances 2026 
              mais ne remplacent pas un calcul officiel par la DGI ou un expert-comptable.
            </p>
          </div>
        </footer>
      </div>

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
