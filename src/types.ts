export interface Garment {
  id: string;
  name: string;
  category: 'suiting' | 'knitwear' | 'outerwear' | 'essentials';
  price: number;
  color: string;
  description: string;
  details: string[];
  imageUrl: string;
  sizes: string[];
}

export interface StylingReport {
  personalAnalysis: string;
  colorHarmony: string;
  fitSizing: string;
  styleArchitecture: string;
  suggestedOutfit: string[];
}

export interface TryOnResult {
  stylingReport: StylingReport;
  tryonImageUrl: string;
  isRealAIImage: boolean;
  processedAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

// Global catalog data
export const LUXURY_CATALOG: Garment[] = [
  {
    id: 'suit',
    name: 'Atelier Double-Breasted Wool Suit',
    category: 'suiting',
    price: 1850,
    color: 'Charcoal Grey',
    description: 'A masterpiece of structural tailoring, constructed from lightweight premium Italian wool-blend fabric with clean shoulders and fluid drapes.',
    details: [
      'Double-breasted horn button closure',
      '85% Virgin Wool, 15% Mulberry Silk',
      'Fully lined with signature Bemberg silk',
      'Peak lapels, double back vent',
      'Handcrafted in Milan, Italy'
    ],
    imageUrl: '/src/assets/images/lookbook_suit_1782826676710.jpg',
    sizes: ['46 (S)', '48 (M)', '50 (L)', '52 (XL)']
  },
  {
    id: 'knitwear',
    name: 'Cashmere Heavy-Knit Turtleneck',
    category: 'knitwear',
    price: 720,
    color: 'Alabaster Cream',
    description: 'Woven from exceptionally soft, ultra-fine cashmere fibers, featuring a structured chunky ribbed collar and cuffs for modern warmth.',
    details: [
      '100% Grade-A Mongolian Cashmere',
      'Chunky 7-gauge heavy knit construction',
      'Naturally breathable and temperature-regulating',
      'Ribbed collar, hem, and cuffs',
      'Sourced from certified ethical sustainable farms'
    ],
    imageUrl: '/src/assets/images/lookbook_knitwear_1782826692504.jpg',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'streetwear',
    name: 'Silk Technical Utility Overshirt',
    category: 'outerwear',
    price: 540,
    color: 'Obsidian Black',
    description: 'A contemporary luxury staple blending technical nylon-blend durability with the organic sheen of mulberry silk, ideal for elegant layering.',
    details: [
      'Water-repellent silk-blend technical weave',
      'Dual hidden-zip utility chest pockets',
      'Premium matte silver metal snaps',
      'Relaxed architectural shoulders',
      'Designed to pair with structured trousers'
    ],
    imageUrl: '/src/assets/images/lookbook_streetwear_1782826704910.jpg',
    sizes: ['S', 'M', 'L', 'XL']
  }
];
