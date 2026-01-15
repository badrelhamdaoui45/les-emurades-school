
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Page } from '../types';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-32 overflow-hidden bg-gradient-to-br from-blue-50 to-white">
      {/* Abstract Background Shapes */}
      <div className="absolute top-20 -right-20 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-lime-100 rounded-full blur-3xl opacity-60"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-bold tracking-wider uppercase mb-6">
              Bienvenue à l'Ecole Les Emeraudes
            </span>
            <h1 className="text-5xl md:text-7xl font-kids font-bold text-gray-900 leading-[1.1]">
              Faire de chaque <span className="text-[#00AEEF]">enfant</span> une <span className="text-[#A4D100]">réussite</span>.
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-lg leading-relaxed">
              De la maternelle au lycée, nous accompagnons nos élèves vers l'excellence académique dans un cadre épanouissant au cœur du Maroc.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => onNavigate(Page.Admission)}
              className="px-8 py-4 bg-[#00AEEF] text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all flex items-center gap-2 transform hover:-translate-y-1"
            >
              Inscriptions 2024/2025 <ArrowRight size={20} />
            </button>
            <button
              onClick={() => onNavigate(Page.About)}
              className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              Découvrir l'école <Play size={18} fill="currentColor" />
            </button>
          </div>

          <div className="flex items-center gap-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/id/${i + 60}/100/100`}
                  className="w-12 h-12 rounded-full border-4 border-white shadow-sm"
                  alt="Student"
                />
              ))}
            </div>
            <p className="text-sm text-gray-500 font-medium">
              Plus de <span className="text-gray-900 font-bold">500 élèves</span> nous font confiance.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF007F] via-[#A4D100] to-[#00AEEF] rounded-[40px] blur-2xl opacity-10 rotate-3 animate-pulse"></div>
          <iframe
            src="https://drive.google.com/file/d/1Sv9j4ANUX3biTZ5Rur4NW0ppB7jUtv-1/preview?autoplay=1&muted=1&controls=0&loop=1"
            className="rounded-[40px] shadow-2xl relative z-10 border-8 border-white object-cover aspect-square w-full h-full pointer-events-none"
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            tabIndex={-1}
          ></iframe>
          {/* Decorative floating labels */}
          <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl z-20 hidden lg:block animate-bounce-slow">
            <span className="text-[#FF9100] font-kids font-bold text-lg">Maternelle</span>
          </div>
          <div className="absolute top-1/2 -left-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden lg:block">
            <span className="text-[#ED1C24] font-kids font-bold text-lg">Primaire</span>
          </div>
          <div className="absolute bottom-10 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 hidden lg:block">
            <span className="text-[#00AEEF] font-kids font-bold text-lg">Lycée</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
