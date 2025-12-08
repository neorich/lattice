export enum AppView {
  HOME = 'HOME',
  CATEGORY = 'CATEGORY',
  MODEL_DETAIL = 'MODEL_DETAIL',
}

export interface MentalModelContent {
  definition: string;
  analogy: string;
  analogyIcon: string; // Used to map to Lucide icons dynamically
  visualColor: string;
  origin: string; // New field for Storytelling/History
  howToUse: string[];
  examples: string[]; 
  quote?: string;
}

export interface MentalModel {
  id: string;
  name: string;
  shortDescription: string;
  content: MentalModelContent;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  gradient: string;
  models: MentalModel[];
}