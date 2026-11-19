import { useState } from 'react';
import { Calculator, Info, MessageSquare, Moon, Sun } from 'lucide-react';
import CalculatorPanel from './sections/CalculatorPanel';
import GuidePanel from './sections/GuidePanel';
import FeedbackPanel from './sections/FeedbackPanel';

type TabType = 'calculator' | 'guide' | 'feedback';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('calculator');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  return (
    <div 
      className={`min-h-screen ${isDarkMode ? 'text-white' : 'light-mode text-slate-900'} transition-colors duration-300`}
      style={{
        backgroundImage: isDarkMode 
          ? "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='1440' height='560' preserveAspectRatio='none' viewBox='0 0 1440 560'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1000%26quot%3b)' fill='none'%3e%3crect width='1440' height='560' x='0' y='0' fill='%230e2a47'%3e%3c/rect%3e%3cpath d='M0%2c606.736C130.701%2c621.091%2c271.748%2c665.613%2c386.434%2c601.302C502.234%2c536.366%2c560.311%2c400.12%2c596.332%2c272.336C629.198%2c155.745%2c602.925%2c35.525%2c579.416%2c-83.307C557.061%2c-196.305%2c528.276%2c-306.299%2c463.074%2c-401.256C392.109%2c-504.606%2c314.556%2c-630.08%2c190.69%2c-649.429C66.444%2c-668.837%2c-37.154%2c-559.778%2c-145.744%2c-496.359C-229.522%2c-447.431%2c-310.234%2c-397.102%2c-370.943%2c-321.424C-429.934%2c-247.887%2c-469.415%2c-162.606%2c-487.675%2c-70.117C-506.677%2c26.127%2c-501.875%2c123.031%2c-477.453%2c218.045C-449.038%2c328.594%2c-423.995%2c449.951%2c-335.477%2c522.013C-244.183%2c596.334%2c-117.017%2c593.884%2c0%2c606.736' fill='%230b2239'%3e%3c/path%3e%3cpath d='M1440 1068.711C1570.607 1066.49 1703.255 1211.001 1816.2069999999999 1145.3890000000001 1927.722 1080.612 1892.941 907.346 1930.2939999999999 783.91 1961.779 679.864 2010.934 585.262 2018.519 476.822 2027.673 345.954 2073 184.399 1978.6 93.30099999999999 1882.329 0.3970000000000482 1718.7 82.351 1586.7640000000001 60.16699999999997 1475.917 41.528999999999996 1378.01-48.668000000000006 1267.875-26.202999999999975 1155.531-3.2870000000000346 1082.326 98.77499999999998 1001.043 179.64100000000002 913.33 266.905 785.146 341.063 774.788 464.35699999999997 764.411 587.88 903.822 668.724 950.3009999999999 783.638 999.948 906.384 941.049 1091.714 1055.478 1158.328 1171.57 1225.9099999999999 1305.689 1070.995 1440 1068.711' fill='%23113255'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1000'%3e%3crect width='1440' height='560' fill='white'%3e%3c/rect%3e%3c/mask%3e%3c/defs%3e%3c/svg%3e\")"
          : "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' version='1.1' xmlns:xlink='http://www.w3.org/1999/xlink' xmlns:svgjs='http://svgjs.dev/svgjs' width='1440' height='560' preserveAspectRatio='none' viewBox='0 0 1440 560'%3e%3cg mask='url(%26quot%3b%23SvgjsMask1000%26quot%3b)' fill='none'%3e%3crect width='1440' height='560' x='0' y='0' fill='%23f0f4f8'%3e%3c/rect%3e%3cpath d='M0%2c606.736C130.701%2c621.091%2c271.748%2c665.613%2c386.434%2c601.302C502.234%2c536.366%2c560.311%2c400.12%2c596.332%2c272.336C629.198%2c155.745%2c602.925%2c35.525%2c579.416%2c-83.307C557.061%2c-196.305%2c528.276%2c-306.299%2c463.074%2c-401.256C392.109%2c-504.606%2c314.556%2c-630.08%2c190.69%2c-649.429C66.444%2c-668.837%2c-37.154%2c-559.778%2c-145.744%2c-496.359C-229.522%2c-447.431%2c-310.234%2c-397.102%2c-370.943%2c-321.424C-429.934%2c-247.887%2c-469.415%2c-162.606%2c-487.675%2c-70.117C-506.677%2c26.127%2c-501.875%2c123.031%2c-477.453%2c218.045C-449.038%2c328.594%2c-423.995%2c449.951%2c-335.477%2c522.013C-244.183%2c596.334%2c-117.017%2c593.884%2c0%2c606.736' fill='%23e8eef5'%3e%3c/path%3e%3cpath d='M1440 1068.711C1570.607 1066.49 1703.255 1211.001 1816.2069999999999 1145.3890000000001 1927.722 1080.612 1892.941 907.346 1930.2939999999999 783.91 1961.779 679.864 2010.934 585.262 2018.519 476.822 2027.673 345.954 2073 184.399 1978.6 93.30099999999999 1882.329 0.3970000000000482 1718.7 82.351 1586.7640000000001 60.16699999999997 1475.917 41.528999999999996 1378.01-48.668000000000006 1267.875-26.202999999999975 1155.531-3.2870000000000346 1082.326 98.77499999999998 1001.043 179.64100000000002 913.33 266.905 785.146 341.063 774.788 464.35699999999997 764.411 587.88 903.822 668.724 950.3009999999999 783.638 999.948 906.384 941.049 1091.714 1055.478 1158.328 1171.57 1225.9099999999999 1305.689 1070.995 1440 1068.711' fill='%23d4dbe6'%3e%3c/path%3e%3c/g%3e%3cdefs%3e%3cmask id='SvgjsMask1000'%3e%3crect width='1440' height='560' fill='white'%3e%3c/rect%3e%3c/mask%3e%3c/defs%3e%3c/svg%3e\")",
        backgroundColor: isDarkMode ? '#0e2a47' : '#f0f4f8',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="container mx-auto px-4 py-8 max-w-5xl">
        {/* Header */}
        <div className="relative mb-6 pr-14 text-left sm:pl-14 sm:text-center">
          <h1 className={`text-2xl sm:text-3xl md:text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'} mb-4`}>
            Calculateur IRSA Madagascar
          </h1>
          <p className={`text-sm md:text-base ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Conforme à la Loi de Finances 2026
          </p>
          {/* Theme Toggle */}
          <div className="absolute top-0 right-0">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-3 rounded-xl ${isDarkMode ? 'bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:text-white' : 'bg-white/80 border border-slate-200/50 text-slate-600 hover:text-slate-900'} backdrop-blur-sm transition-colors`}
              aria-label={isDarkMode ? "Activer le mode clair" : "Activer le mode sombre"}
              title={isDarkMode ? "Mode clair" : "Mode sombre"}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav aria-label="Navigation principale" className={`mb-8 rounded-2xl p-2 ${isDarkMode ? 'bg-slate-800/50 border border-slate-700/50' : 'bg-white/80 border border-slate-200/50'} backdrop-blur-sm shadow-xl`}>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('calculator')}
              aria-pressed={activeTab === 'calculator'}
              className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs font-medium transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'calculator'
                  ? 'bg-blue-700 text-white shadow-lg'
                  : isDarkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span className="hidden sm:inline">Calculateur IRSA</span>
              <span className="sm:hidden">Calculateur</span>
            </button>
            <button
              onClick={() => setActiveTab('guide')}
              aria-pressed={activeTab === 'guide'}
              className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs font-medium transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'guide'
                  ? 'bg-blue-700 text-white shadow-lg'
                  : isDarkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Info className="w-4 h-4" />
              <span className="hidden sm:inline">Infos & Guide 2026</span>
              <span className="sm:hidden">Guide</span>
            </button>
            <button
              onClick={() => setActiveTab('feedback')}
              aria-pressed={activeTab === 'feedback'}
              className={`flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-2 text-xs font-medium transition-colors sm:flex-row sm:gap-2 sm:px-4 sm:text-sm ${
                activeTab === 'feedback'
                  ? 'bg-blue-700 text-white shadow-lg'
                  : isDarkMode
                  ? 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>Avis</span>
            </button>
          </div>
        </nav>

        {/* Content */}
        <main className="mb-20">
          <CalculatorPanel isDarkMode={isDarkMode} active={activeTab === 'calculator'} />

          {activeTab === 'guide' && <GuidePanel isDarkMode={isDarkMode} />}

          <FeedbackPanel isDarkMode={isDarkMode} active={activeTab === 'feedback'} />
        </main>

        {/* Footer */}
        <footer className={`mt-16 py-8 border-t ${isDarkMode ? 'border-slate-700/50 text-slate-300' : 'border-slate-200 text-slate-600'} text-center text-sm`}>
          <div className="container mx-auto px-4">
            <p>© 2026 Roni Ratsimbazafy • Calculateur IRSA Madagascar v1.0</p>
            <p className="mt-2 text-xs">
              Cet outil est fourni à titre indicatif. Les résultats sont conformes à la Loi de Finances 2026 
              mais ne remplacent pas un calcul officiel par la DGI ou un expert-comptable.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
