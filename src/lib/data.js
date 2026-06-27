export const products = [
  {
    id: 'meridian-desk',
    name: 'Meridian Desk',
    category: 'Furniture',
    price: 1299,
    originalPrice: 1599,
    description: 'Handcrafted solid walnut desk with cable management and modular storage. Designed for the modern creative professional.',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1493934558415-9d19f0b2b4d2?w=800&auto=format&fit=crop&q=60',
    ],
    isNew: true,
    variants: [
      { id: 'walnut', name: 'Walnut', color: '#5c4033' },
      { id: 'oak', name: 'White Oak', color: '#d4c5b0' },
      { id: 'black', name: 'Matte Black', color: '#1a1a1a' },
    ],
  },
  {
    id: 'aurora-lamp',
    name: 'Aurora Lamp',
    category: 'Lighting',
    price: 249,
    description: 'Minimalist LED desk lamp with adjustable color temperature and wireless charging base.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1513506003013-d5347e0f95d1?w=800&auto=format&fit=crop&q=60',
    ],
    isNew: true,
    variants: [
      { id: 'white', name: 'Cloud White', color: '#f5f5f5' },
      { id: 'black', name: 'Midnight', color: '#1a1a1a' },
    ],
  },
  {
    id: 'nebula-chair',
    name: 'Nebula Chair',
    category: 'Furniture',
    price: 899,
    originalPrice: 1099,
    description: 'Ergonomic mesh chair with lumbar support and breathable fabric. Perfect for long work sessions.',
      image: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&auto=format&fit=crop&q=60',
  images: [
    'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&auto=format&fit=crop&q=60',
    'https://images.unsplash.com/photo-1505843490538-5133c67c7d0e?w=800&auto=format&fit=crop&q=60',
  ],
    variants: [
      { id: 'charcoal', name: 'Charcoal', color: '#374151' },
      { id: 'sand', name: 'Desert Sand', color: '#d4c5b0' },
    ],
  },
  {
    id: 'cipher-shelf',
    name: 'Cipher Shelf',
    category: 'Storage',
    price: 459,
    description: 'Modular wall-mounted shelf system with hidden brackets. Expandable and customizable.',
    image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&auto=format&fit=crop&q=60',
    images: [
      'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=800&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1558997519-83ea9252edf8?w=800&auto=format&fit=crop&q=60',
    ],
    variants: [
      { id: 'natural', name: 'Natural Oak', color: '#c4a77d' },
      { id: 'walnut', name: 'Dark Walnut', color: '#5c4033' },
    ],
  },
]