export type Language = 'id' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ProjectFilterKey = 'all' | 'pkl' | 'competition' | 'business' | 'design';

export interface GalleryItem {
  src: string;
  title: string;
  subtitle?: string;
}

export interface Project {
  id: string;
  title: string;
  categoryKey: ProjectFilterKey;
  categoryLabel: string;
  subtitle: string;
  visualType: 'photo' | 'umkm-pdf' | 'design-canva' | 'competition-cert';
  image?: string;
  extraImage?: string;
  gallery?: GalleryItem[];
  period?: string;
  location?: string;
  overview: string;
  problem: string;
  solution: string;
  role: string[];
  tools: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
  keyFeatures: string[];
  pdfUrl?: string;
  pdfLabel?: string;
  pdfShortLabel?: string;
  pdfFileTitle?: string;
  pdfFileDesc?: string;
  pdfDownloadName?: string;
  externalUrl?: string;
  externalLabel?: string;
  githubUrl?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string[];
  icon: 'Briefcase' | 'Layout' | 'Layers' | 'Users';
}

export interface ExperienceItem {
  period: string;
  role: string;
  institution: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface AchievementHighlight {
  title: string;
  organizer: string;
  period: string;
  badge: string;
  description: string;
  image: string;
  isCertificate?: boolean;
  pdfUrl?: string;
}
