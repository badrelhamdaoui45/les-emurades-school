
export enum Page {
  Home = 'home',
  About = 'about',
  Programs = 'programs',
  Admission = 'admission',
  Contact = 'contact'
}

export interface LevelInfo {
  id: string;
  title: string;
  description: string;
  color: string;
  icon: string;
  image: string;
}

export interface NavItem {
  label: string;
  page: Page;
}
