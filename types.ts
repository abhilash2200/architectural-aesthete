export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  image: string;
  description: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'ruler' | 'home' | 'box' | 'layers';
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface ProjectDetail {
  slug: string;
  client: string;
  area: string;
  status: string;
  team: string;
  concept: string;
  materials: string;
  materialImages?: string[];
  images: string[];
  floorPlan: string;
}