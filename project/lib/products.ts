export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Heritage Oak Dining Table',
    price: '$2,850',
    description: 'Handcrafted from sustainably sourced oak with traditional joinery techniques. Seats 6-8 comfortably.',
    image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600',
    featured: true,
  },
  {
    id: '2',
    name: 'Artisan Walnut Bookshelf',
    price: '$1,650',
    description: 'Beautiful floating shelves made from premium walnut wood with invisible mounting system.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600',
    featured: true,
  },
  {
    id: '3',
    name: 'Custom Live-Edge Console',
    price: '$3,200',
    description: 'One-of-a-kind console featuring natural live-edge wood with steel hairpin legs.',
    image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=600',
    featured: true,
  },
  {
    id: '4',
    name: 'Scandinavian Accent Chair',
    price: '$1,250',
    description: 'Minimalist design chair with premium leather upholstery and solid ash wood frame.',
    image: 'https://images.pexels.com/photos/586763/pexels-photo-586763.jpeg?auto=compress&cs=tinysrgb&w=600',
    featured: true,
  },
];

export const testimonials = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Interior Designer',
    content: 'The craftsmanship is absolutely exceptional. Every piece tells a story and becomes a conversation starter in our clients\' homes.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    role: 'Homeowner',
    content: 'We\'ve had our dining table for three years now, and it still looks as stunning as the day it arrived. True quality investment.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
  {
    id: '3',
    name: 'Emma Thompson',
    role: 'Architect',
    content: 'The attention to detail and sustainable practices make this my go-to recommendation for clients seeking heirloom-quality furniture.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
    rating: 5,
  },
];