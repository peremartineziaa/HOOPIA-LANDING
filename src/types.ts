export interface LeadFormData {
  nom: string;
  cognoms: string;
  club: string;
  carrec: string;
  email: string;
  telefon: string;
  esportistes: string;
  missatge: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details?: string;
}

export interface AudienceRole {
  id: string;
  title: string;
  quote: string;
  tag: string;
  benefits: string[];
}
