export interface Project {
  id: string;
  category: string;
  title: string;
  image: string;
  alt: string;
}

export interface JournalPost {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
}

export interface Service {
  id: string;
  number: string;
  name: string;
  image: string;
  alt: string;
  description: string;
}

export interface Milestone {
  value: string;
  suffix: string;
  label: string;
}

export interface NavLink {
  label: string;
  href: string;
  count?: string;
}

export interface ClientLogo {
  name: string;
  svgContent?: string;
  subtext?: string;
}
