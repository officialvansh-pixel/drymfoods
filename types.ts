export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  imageUrl: string;
  badge?: string;
  isVegetarian: boolean;
  spiceLevel: 'Mild' | 'Medium' | 'Spicy';
}

export enum ProductCategory {
  MAIN_COURSE = 'Main Course',
  RICE_COMBO = 'Rice Combo',
  SNACKS = 'Snacks',
  JAIN = 'Jain Special',
  HEALTHY = 'Healthy Eats',
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  avatarUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}