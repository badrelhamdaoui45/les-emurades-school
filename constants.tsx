
import React from 'react';
import { Page, LevelInfo, NavItem } from './types';
import { Baby, BookOpen, GraduationCap, School } from 'lucide-react';
import logo from './images/LOGO-1.png';

export const COLORS = {
  pink: '#FF007F',
  lime: '#A4D100',
  orange: '#FF9100',
  blue: '#00AEEF',
  red: '#ED1C24',
  yellow: '#FFF200',
  gray: '#4B5563'
};

// Updated to the correct path in the images folder
export const LOGO_URL = logo;

export const LEVELS: LevelInfo[] = [
  {
    id: 'maternelle',
    title: 'Maternelle',
    description: 'Un environnement ludique et sécurisé pour l\'épanouissement des plus petits.',
    color: 'bg-[#FF007F]',
    icon: 'Baby',
    image: 'https://picsum.photos/id/1025/800/600'
  },
  {
    id: 'primaire',
    title: 'Primaire',
    description: 'Apprentissage fondamental et développement de la curiosité intellectuelle.',
    color: 'bg-[#A4D100]',
    icon: 'BookOpen',
    image: 'https://picsum.photos/id/1/800/600'
  },
  {
    id: 'college',
    title: 'Collège',
    description: 'Transition vers l\'autonomie et renforcement des connaissances académiques.',
    color: 'bg-[#00AEEF]',
    icon: 'School',
    image: 'https://picsum.photos/id/20/800/600'
  },
  {
    id: 'lycee',
    title: 'Lycée',
    description: 'Excellence académique et préparation intensive pour le baccalauréat.',
    color: 'bg-[#ED1C24]',
    icon: 'GraduationCap',
    image: 'https://picsum.photos/id/42/800/600'
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', page: Page.Home },
  { label: 'L\'école', page: Page.About },
  { label: 'Programmes', page: Page.Programs },
  { label: 'Admissions', page: Page.Admission },
  { label: 'Contact', page: Page.Contact }
];
