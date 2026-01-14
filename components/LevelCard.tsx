
import React from 'react';
import { LevelInfo } from '../types';
import * as Icons from 'lucide-react';

interface LevelCardProps {
  level: LevelInfo;
}

const LevelCard: React.FC<LevelCardProps> = ({ level }) => {
  const IconComponent = (Icons as any)[level.icon];

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 transform hover:-translate-y-2">
      <div className="h-48 overflow-hidden">
        <img 
          src={level.image} 
          alt={level.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-8">
        <div className={`w-14 h-14 ${level.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-gray-200 transform -translate-y-12 mb-[-32px] border-4 border-white`}>
          {IconComponent && <IconComponent size={28} />}
        </div>
        <h3 className="text-2xl font-kids font-bold text-gray-900 mb-3">{level.title}</h3>
        <p className="text-gray-600 leading-relaxed mb-6">
          {level.description}
        </p>
        <button className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 uppercase tracking-widest transition-colors">
          En savoir plus <Icons.ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default LevelCard;
