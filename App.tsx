
import React, { useState, useEffect } from 'react';
import { AppView } from './types';
import CatLogo from './components/CatLogo';
import Menu from './components/Menu';
import ExamSimulation from './components/ExamSimulation';
import SectionPractice from './components/SectionPractice';
import ReadingStudy from './components/ReadingStudy';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.SPLASH);

  useEffect(() => {
    const timer = setTimeout(() => {
      setView(AppView.MENU);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const renderContent = () => {
    switch (view) {
      case AppView.SPLASH:
        return (
          <div className="flex flex-col items-center justify-center min-h-screen animate-fadeIn px-4">
            <CatLogo size="lg" />
            <h1 className="text-7xl font-romantic text-pink-600 mt-8 drop-shadow-sm">ILYNM</h1>
            <p className="text-pink-400 mt-4 font-bold tracking-[0.3em] uppercase text-[10px] bg-pink-50 px-4 py-1 rounded-full">
              Modo Offline Activo
            </p>
          </div>
        );
      case AppView.MENU:
        return (
          <div className="min-h-screen pt-12 pb-20">
            <div className="flex flex-col items-center mb-12">
               <CatLogo size="sm" animate={false} />
               <h1 className="text-5xl font-romantic text-pink-600 mt-4">ILYNM</h1>
            </div>
            <Menu onSelect={setView} />
            <div className="fixed bottom-6 w-full text-center">
               <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">Preparación Académica v1.0</p>
            </div>
          </div>
        );
      case AppView.EXAM_SIM:
        return (
          <div className="min-h-screen pt-8 pb-12 bg-white">
            <nav className="max-w-7xl mx-auto px-4 mb-8">
              <button onClick={() => setView(AppView.MENU)} className="group text-blue-600 font-bold flex items-center space-x-2 hover:bg-blue-50 px-4 py-2 rounded-xl transition-all">
                <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
                <span>Menú Principal</span>
              </button>
            </nav>
            <ExamSimulation />
          </div>
        );
      case AppView.SECTION_PRACTICE:
        return (
          <div className="min-h-screen pt-8 pb-12">
            <nav className="max-w-2xl mx-auto px-4 mb-8">
              <button onClick={() => setView(AppView.MENU)} className="group text-emerald-600 font-bold flex items-center space-x-2 hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all">
                <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
                <span>Menú Principal</span>
              </button>
            </nav>
            <SectionPractice />
          </div>
        );
      case AppView.READING_STUDY:
        return (
          <div className="min-h-screen pt-8 pb-12">
            <nav className="max-w-5xl mx-auto px-4 mb-8">
              <button onClick={() => setView(AppView.MENU)} className="group text-amber-600 font-bold flex items-center space-x-2 hover:bg-amber-50 px-4 py-2 rounded-xl transition-all">
                <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
                <span>Menú Principal</span>
              </button>
            </nav>
            <ReadingStudy />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#fffcf8] min-h-screen selection:bg-pink-100 selection:text-pink-600">
      {renderContent()}
    </div>
  );
};

export default App;
