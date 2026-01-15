
import React from 'react';
import { Target, Heart, Award, Shield } from 'lucide-react';
import aboutImage from '../images/slide-images/IMG_9039.jpg';

const About: React.FC = () => {
  const values = [
    { icon: <Target className="text-[#00AEEF]" />, title: 'Excellence', text: 'Une éducation de haut niveau.' },
    { icon: <Heart className="text-[#FF007F]" />, title: 'Épanouissement', text: 'Priorité au bien-être de l\'enfant.' },
    { icon: <Award className="text-[#A4D100]" />, title: 'Intégrité', text: 'Formation de citoyens responsables.' },
    { icon: <Shield className="text-[#FF9100]" />, title: 'Sécurité', text: 'Un environnement protégé.' }
  ];

  return (
    <div className="pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-blue-600 font-bold uppercase tracking-widest mb-4">Notre Histoire</h2>
            <h3 className="text-4xl md:text-5xl font-kids font-bold text-gray-900 mb-6">
              Une passion pour l'éducation depuis plus de 20 ans.
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              L'Ecole Les Emeraudes est une institution éducative de référence à Casablanca. Notre mission est d'offrir un enseignement bilingue de qualité, favorisant l'épanouissement personnel et la réussite académique de chaque élève.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-md transition-all">
                  <div className="p-2 bg-white rounded-xl shadow-sm">{v.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900">{v.title}</h4>
                    <p className="text-sm text-gray-500">{v.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#A4D100]/20 rounded-full blur-3xl"></div>
            <img
              src={aboutImage}
              alt="School building"
              className="rounded-[40px] shadow-2xl relative z-10 w-full h-auto object-cover"
            />
            <div className="absolute -bottom-6 right-6 bg-white p-6 rounded-3xl shadow-xl z-20 border border-gray-100">
              <p className="text-3xl font-kids font-bold text-[#00AEEF]">100%</p>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Réussite au BAC</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
