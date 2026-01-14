
import React, { useState } from 'react';
import { Facebook, Instagram, Linkedin, Heart } from 'lucide-react';
import { Page } from '../types';
import { COLORS, LOGO_URL } from '../constants';
import footerLogo from '../images/LOGO-FOOTER.png';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <img
                src={footerLogo}
                alt="Logo"
                className="h-24 w-auto object-contain opacity-90 block"
              />
            </div>
            <p className="text-gray-400 leading-relaxed">
              Une institution d'excellence au Maroc, dédiée au développement intégral de l'enfant dans un environnement moderne et stimulant.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-400">Navigation</h4>
            <ul className="space-y-4">
              {['Accueil', 'L\'école', 'Programmes', 'Admissions', 'Contact'].map((item, i) => (
                <li key={i}>
                  <button
                    onClick={() => onNavigate([Page.Home, Page.About, Page.Programs, Page.Admission, Page.Contact][i])}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-[#A4D100]">Niveaux</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Maternelle</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Primaire</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Collège</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Lycée</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-[#FF9100]">Newsletter</h4>
            <p className="text-gray-400 mb-6">Recevez les dernières nouvelles et évènements de l'école.</p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="bg-gray-800 border-none rounded-xl px-4 py-3 text-sm flex-grow outline-none focus:ring-2 ring-blue-500"
              />
              <button className="bg-blue-600 px-4 rounded-xl font-bold hover:bg-blue-700 transition-colors">OK</button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© 2024 Ecole Les Emeraudes. Tous droits réservés.</p>
          <p className="flex items-center gap-1">
            Fait avec <Heart size={14} className="text-red-500 fill-current" /> au Maroc
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
