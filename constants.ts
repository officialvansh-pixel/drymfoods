import { Product, ProductCategory, Testimonial } from './types';

export const HERO_IMAGE = "https://picsum.photos/id/431/1920/1080"; // Coffee/Tea vibe, warm
export const STORY_IMAGE = "https://picsum.photos/id/292/800/800"; // Ingredients/Spices

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Homestyle Rajma Chawal',
    description: 'Slow-cooked kidney beans in a rich tomato gravy served with aromatic basmati rice. Just like Mom makes.',
    price: 249,
    category: ProductCategory.RICE_COMBO,
    imageUrl: 'https://picsum.photos/seed/rajma/600/400',
    badge: 'Best Seller',
    isVegetarian: true,
    spiceLevel: 'Medium'
  },
  {
    id: '2',
    name: 'Dal Makhani & Naan',
    description: 'Creamy black lentils simmered overnight with butter and cream, paired with soft garlic naan.',
    price: 299,
    category: ProductCategory.MAIN_COURSE,
    imageUrl: 'https://picsum.photos/seed/dal/600/400',
    isVegetarian: true,
    spiceLevel: 'Mild'
  },
  {
    id: '3',
    name: 'Poha with Sev',
    description: 'Flattened rice sautéed with onions, mustard seeds, and curry leaves. A perfect light breakfast.',
    price: 149,
    category: ProductCategory.SNACKS,
    imageUrl: 'https://picsum.photos/seed/poha/600/400',
    isVegetarian: true,
    spiceLevel: 'Mild'
  },
  {
    id: '4',
    name: 'Jain Paneer Butter Masala',
    description: 'Rich and creamy paneer gravy made without onions or garlic. Pure and delicious.',
    price: 279,
    category: ProductCategory.JAIN,
    imageUrl: 'https://picsum.photos/seed/jain/600/400',
    badge: 'Jain Special',
    isVegetarian: true,
    spiceLevel: 'Medium'
  },
  {
    id: '5',
    name: 'Quinoa Khichdi',
    description: 'A healthy twist on the comfort classic. High protein quinoa cooked with lentils and veggies.',
    price: 349,
    category: ProductCategory.HEALTHY,
    imageUrl: 'https://picsum.photos/seed/quinoa/600/400',
    badge: 'New',
    isVegetarian: true,
    spiceLevel: 'Mild'
  },
  {
    id: '6',
    name: 'Chole Bhature Kit',
    description: 'Spicy chickpeas with fluffy fried bread. Sunday brunch sorted in minutes.',
    price: 289,
    category: ProductCategory.MAIN_COURSE,
    imageUrl: 'https://picsum.photos/seed/chole/600/400',
    isVegetarian: true,
    spiceLevel: 'Spicy'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Aditi Sharma',
    location: 'Bangalore',
    text: "Living away from home, I missed my mom's Rajma Chawal the most. Drym Foods tastes exactly like what she makes. It's comfort in a box.",
    avatarUrl: 'https://picsum.photos/seed/aditi/100/100'
  },
  {
    id: '2',
    name: 'Rahul Verma',
    location: 'Mumbai',
    text: "The Jain meals are a lifesaver for my parents when they travel. Totally pure, no onion/garlic, yet so flavorful.",
    avatarUrl: 'https://picsum.photos/seed/rahul/100/100'
  },
  {
    id: '3',
    name: 'Priya Mehta',
    location: 'Delhi',
    text: "Honest ingredients. No preservatives after-taste. My kids love the Poha for tiffin.",
    avatarUrl: 'https://picsum.photos/seed/priya/100/100'
  }
];

export const CATEGORIES = [
  { name: 'All', value: 'all' },
  { name: 'Rice Combos', value: ProductCategory.RICE_COMBO },
  { name: 'Main Course', value: ProductCategory.MAIN_COURSE },
  { name: 'Snacks', value: ProductCategory.SNACKS },
  { name: 'Jain Special', value: ProductCategory.JAIN },
  { name: 'Healthy', value: ProductCategory.HEALTHY },
];