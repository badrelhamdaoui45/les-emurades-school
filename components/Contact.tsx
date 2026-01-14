
import React from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-32 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[#ED1C24] font-bold uppercase tracking-widest mb-4">Contactez-nous</h2>
          <h3 className="text-4xl font-kids font-bold text-gray-900">Une question ? Nous sommes là pour vous répondre.</h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MapPin size={32} />
            </div>
            <h4 className="text-xl font-bold mb-2">Notre Adresse</h4>
            <p className="text-gray-600">Rue des Emeraudes, Quartier Palmier, Casablanca, Maroc</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-pink-50 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone size={32} />
            </div>
            <h4 className="text-xl font-bold mb-2">Téléphone</h4>
            <p className="text-gray-600">+212 5 22 XX XX XX</p>
            <p className="text-gray-600">+212 6 61 XX XX XX</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 text-center">
            <div className="w-16 h-16 bg-lime-50 text-lime-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Clock size={32} />
            </div>
            <h4 className="text-xl font-bold mb-2">Horaires</h4>
            <p className="text-gray-600">Lundi - Vendredi: 08h00 - 18h00</p>
            <p className="text-gray-600">Samedi: 09h00 - 12h00</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-[40px] shadow-xl overflow-hidden p-8 lg:p-12">
          <div className="space-y-8">
            <h4 className="text-3xl font-kids font-bold">Envoyez-nous un message</h4>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Nom Complet</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none" placeholder="Votre nom" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email</label>
                  <input type="email" className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none" placeholder="votre@email.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Sujet</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none appearance-none">
                  <option>Demande d'inscription</option>
                  <option>Renseignement général</option>
                  <option>Prendre rendez-vous</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-gray-50 border-transparent focus:bg-white focus:border-blue-500 transition-all outline-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
              </div>
              <button className="w-full py-4 bg-[#00AEEF] text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-600 transition-all flex items-center justify-center gap-2">
                Envoyer le message <Send size={20} />
              </button>
            </form>
          </div>
          <div className="relative min-h-[400px] rounded-3xl overflow-hidden border border-gray-100 shadow-inner">
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-500 font-bold uppercase tracking-widest text-center p-8">
               <div className="space-y-4">
                 <MapPin size={48} className="mx-auto text-blue-500" />
                 <p>Carte de localisation<br/>Casablanca, Maroc</p>
               </div>
             </div>
             {/* Simple static map overlay style */}
             <img src="https://picsum.photos/id/164/1200/1200" alt="Map Location" className="w-full h-full object-cover opacity-30 grayscale" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
