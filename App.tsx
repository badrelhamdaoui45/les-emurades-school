
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImageSlider from './components/ImageSlider';
import LevelCard from './components/LevelCard';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VideoSection from './components/VideoSection';
import { LEVELS } from './constants';
import { Users, GraduationCap, Building2, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderContent = () => {
    switch (currentPage) {
      case Page.Home:
        return (
          <>
            <Hero onNavigate={setCurrentPage} />

            <ImageSlider />
            {/* Levels Section */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-[#00AEEF] font-bold uppercase tracking-widest mb-4">Nos Niveaux Scolaires</h2>
                  <h3 className="text-4xl md:text-5xl font-kids font-bold text-gray-900 mb-6">
                    Un parcours d'apprentissage adapté
                  </h3>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Nous offrons un cycle complet d'enseignement conforme aux standards du Ministère de l'Éducation Nationale avec une ouverture internationale.
                  </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {LEVELS.map((level) => (
                    <LevelCard key={level.id} level={level} />
                  ))}
                </div>
              </div>
            </section>

            {/* Statistics Section */}
            <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
                  <div className="space-y-2">
                    <div className="text-5xl font-kids font-bold text-[#00AEEF]">20+</div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Années d'expérience</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-5xl font-kids font-bold text-[#A4D100]">500+</div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Élèves</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-5xl font-kids font-bold text-[#FF9100]">50+</div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Enseignants qualifiés</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-5xl font-kids font-bold text-[#ED1C24]">100%</div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Réussite Examens</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <div className="grid grid-cols-2 gap-4">
                    <img src="https://picsum.photos/id/201/600/600" className="rounded-3xl shadow-lg mt-12" alt="Art room" />
                    <img src="https://picsum.photos/id/202/600/600" className="rounded-3xl shadow-lg" alt="Library" />
                  </div>
                  <div className="space-y-8">
                    <h2 className="text-[#FF007F] font-bold uppercase tracking-widest">Pourquoi nous choisir ?</h2>
                    <h3 className="text-4xl font-kids font-bold text-gray-900 leading-tight">L'innovation pédagogique au service de l'excellence.</h3>

                    <div className="space-y-6">
                      <div className="flex gap-5">
                        <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-blue-500">
                          <Globe size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-1">Programme Bilingue</h4>
                          <p className="text-gray-600">Maîtrise parfaite de l'Arabe et du Français avec un renforcement en Anglais dès le jeune âge.</p>
                        </div>
                      </div>
                      <div className="flex gap-5">
                        <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-green-500">
                          <Users size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-1">Activités Parascolaires</h4>
                          <p className="text-gray-600">Théâtre, sports, robotique et arts plastiques pour développer tous les talents.</p>
                        </div>
                      </div>
                      <div className="flex gap-5">
                        <div className="flex-shrink-0 w-12 h-12 bg-white rounded-2xl shadow-md flex items-center justify-center text-pink-500">
                          <Building2 size={24} />
                        </div>
                        <div>
                          <h4 className="text-xl font-bold mb-1">Infrastructures Modernes</h4>
                          <p className="text-gray-600">Laboratoires équipés, salles multimédia et espaces de jeux sécurisés.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <VideoSection />

            {/* Testimonials */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h3 className="text-3xl font-kids font-bold">Ce que disent nos parents</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { name: "Mme Amrani", text: "Mes enfants s'épanouissent chaque jour davantage. L'équipe pédagogique est exceptionnelle.", level: "Parent de Primaire" },
                    { name: "M. Tazi", text: "Une rigueur académique qui prépare vraiment bien au lycée. Je recommande vivement.", level: "Parent de Collège" },
                    { name: "Mme Berrada", text: "Le cadre est magnifique et sécurisé. On sent que l'enfant est au centre des préoccupations.", level: "Parent de Maternelle" }
                  ].map((t, i) => (
                    <div key={i} className="bg-gray-50 p-8 rounded-3xl relative">
                      <div className="text-blue-500 mb-4 text-4xl font-serif">"</div>
                      <p className="text-gray-700 italic mb-6 leading-relaxed">{t.text}</p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                        <div>
                          <div className="font-bold text-gray-900">{t.name}</div>
                          <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">{t.level}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );
      case Page.About:
        return <About />;
      case Page.Programs:
        return (
          <div className="pt-32 pb-24 min-h-screen flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-4xl font-kids font-bold mb-6">Nos Programmes</h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Le programme de l'Ecole Les Emeraudes est conçu pour stimuler la curiosité intellectuelle tout en respectant le rythme de chaque enfant.
              Nous suivons le programme national marocain enrichi par des approches pédagogiques innovantes.
            </p>
            <div className="mt-12 grid md:grid-cols-2 gap-8 max-w-5xl">
              {LEVELS.map(level => (
                <div key={level.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center">
                  <div className={`w-16 h-16 ${level.color} rounded-2xl mb-4 flex items-center justify-center text-white`}>
                    <GraduationCap size={32} />
                  </div>
                  <h4 className="text-2xl font-kids font-bold mb-4">{level.title}</h4>
                  <p className="text-gray-600">{level.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case Page.Admission:
        return (
          <div className="pt-32 pb-24 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-blue-600 rounded-[40px] p-12 text-white mb-16 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="text-4xl font-kids font-bold mb-6">Admissions 2024 - 2025</h2>
                <p className="text-xl opacity-90 leading-relaxed mb-8">
                  Les inscriptions pour la prochaine rentrée scolaire sont désormais ouvertes.
                  Rejoignez une communauté apprenante et dynamique.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all shadow-lg">
                    Télécharger le dossier (PDF)
                  </button>
                  <button onClick={() => setCurrentPage(Page.Contact)} className="bg-blue-500/50 backdrop-blur-md border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-blue-500/70 transition-all">
                    Prendre rendez-vous
                  </button>
                </div>
              </div>

              <div className="space-y-12">
                <h3 className="text-3xl font-kids font-bold text-center">Processus d'Admission</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    { step: "01", title: "Dossier", text: "Remplissez le formulaire de pré-inscription en ligne ou à l'école." },
                    { step: "02", title: "Test", text: "Un test de niveau est organisé pour évaluer les acquis de l'élève." },
                    { step: "03", title: "Entretien", text: "Un entretien avec la direction pédagogique et les parents." }
                  ].map((s, i) => (
                    <div key={i} className="bg-gray-50 p-8 rounded-3xl border border-gray-100">
                      <div className="text-4xl font-kids font-bold text-blue-200 mb-4">{s.step}</div>
                      <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case Page.Contact:
        return <Contact />;
      default:
        return <Hero onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar currentPage={currentPage} onPageChange={setCurrentPage} />

      <main className="flex-grow">
        {renderContent()}
      </main>

      <Footer onNavigate={setCurrentPage} />

      {/* WhatsApp Floating Button - Common in Morocco */}
      <a
        href="https://wa.me/2126XXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform z-50 animate-bounce-slow"
      >
        <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
