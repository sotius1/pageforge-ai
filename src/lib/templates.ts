export interface PageTemplate {
  id: string;
  name: string;
  title?: string;
  category: string[];
  description: string;
  preview: string;
  sections: TemplateSection[];
  styles: TemplateStyles;
}

export interface TemplateSection {
  id: string;
  type: 'hero' | 'features' | 'testimonials' | 'pricing' | 'cta' | 'about' | 'gallery' | 'contact' | 'stats' | 'faq';
  title?: string;
  subtitle?: string;
  content?: string;
  items?: TemplateItem[];
  buttonText?: string;
  buttonLink?: string;
  image?: string;
  styles?: TemplateStyles;
}

export interface TemplateItem {
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

export interface TemplateStyles {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  font: string;
  borderRadius: string;
  layout: 'centered' | 'split' | 'grid' | 'sidebar';
}

export const templates: PageTemplate[] = [
  {
    id: 'saas-startup',
    name: 'SaaS Startup',
    category: ['saas', 'tech', 'software', 'app', 'startup'],
    description: 'Modern SaaS landing page with feature highlights and pricing',
    preview: '🚀',
    sections: [
      { id: 'hero', type: 'hero', title: 'Build Something Amazing', subtitle: 'The AI-powered platform that transforms how teams work. Get started in minutes.', buttonText: 'Start Free Trial', buttonLink: '#pricing' },
      { id: 'features', type: 'features', title: 'Why Choose Us', subtitle: 'Everything you need to succeed', items: [
        { title: 'Lightning Fast', description: 'Optimized for speed and performance', icon: '⚡' },
        { title: 'AI Powered', description: 'Smart automation that saves hours', icon: '🧠' },
        { title: 'Secure by Default', description: 'Enterprise-grade security built in', icon: '🔒' }
      ]},
      { id: 'stats', type: 'stats', title: 'Trusted by Thousands', items: [
        { title: '10K+', description: 'Active Users' },
        { title: '99.9%', description: 'Uptime' },
        { title: '24/7', description: 'Support' }
      ]},
      { id: 'pricing', type: 'pricing', title: 'Simple Pricing', subtitle: 'Choose the plan that works for you', items: [
        { title: 'Starter', description: '$9/month', icon: '📦' },
        { title: 'Pro', description: '$29/month', icon: '⭐' },
        { title: 'Enterprise', description: 'Custom', icon: '🏢' }
      ]},
      { id: 'cta', type: 'cta', title: 'Ready to Get Started?', subtitle: 'Join thousands of teams already using our platform', buttonText: 'Get Started Free', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#6366f1',
      secondaryColor: '#8b5cf6',
      accentColor: '#f472b6',
      font: 'Inter',
      borderRadius: '12px',
      layout: 'centered'
    }
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    category: ['food', 'restaurant', 'cafe', 'coffee', 'dining', 'bar'],
    description: 'Elegant restaurant page with menu highlights and reservation',
    preview: '🍽️',
    sections: [
      { id: 'hero', type: 'hero', title: 'Authentic Flavors', subtitle: 'Experience culinary excellence in the heart of the city. Fresh ingredients, unforgettable taste.', buttonText: 'Book a Table', buttonLink: '#contact' },
      { id: 'about', type: 'about', title: 'Our Story', subtitle: 'A passion for exceptional cuisine', content: 'Founded in 2010, we bring decades of culinary expertise to every dish. Our chefs source only the finest local ingredients to create memorable dining experiences.' },
      { id: 'features', type: 'features', title: 'What We Offer', items: [
        { title: 'Fresh Ingredients', description: 'Locally sourced, organic produce', icon: '🥬' },
        { title: 'Expert Chefs', description: 'Award-winning culinary team', icon: '👨‍🍳' },
        { title: 'Cozy Atmosphere', description: 'Perfect for any occasion', icon: '🍷' }
      ]},
      { id: 'gallery', type: 'gallery', title: 'Our Dishes', items: [
        { title: 'Signature Pasta', description: 'Handmade fresh daily' },
        { title: 'Grilled Salmon', description: 'Wild-caught Atlantic' },
        { title: 'Seasonal Desserts', description: 'Made in-house' },
        { title: 'Craft Cocktails', description: 'Expertly mixed' }
      ]},
      { id: 'contact', type: 'contact', title: 'Visit Us', subtitle: 'We can\'t wait to serve you', buttonText: 'Reserve Now', buttonLink: 'tel:+1234567890' }
    ],
    styles: {
      primaryColor: '#b45309',
      secondaryColor: '#d97706',
      accentColor: '#fbbf24',
      font: 'Playfair Display',
      borderRadius: '8px',
      layout: 'split'
    }
  },
  {
    id: 'fitness',
    name: 'Fitness Studio',
    category: ['fitness', 'gym', 'workout', 'health', 'sports', 'yoga'],
    description: 'Energetic fitness studio page with class schedules',
    preview: '💪',
    sections: [
      { id: 'hero', type: 'hero', title: 'Transform Your Body', subtitle: 'Join our community and achieve your fitness goals with expert trainers', buttonText: 'Join Now', buttonLink: '#pricing' },
      { id: 'features', type: 'features', title: 'Our Programs', items: [
        { title: 'HIIT Training', description: 'High-intensity interval workouts', icon: '🔥' },
        { title: 'Yoga Flow', description: 'Mind-body connection', icon: '🧘' },
        { title: 'Strength Training', description: 'Build muscle and power', icon: '🏋️' }
      ]},
      { id: 'stats', type: 'stats', title: 'Our Impact', items: [
        { title: '500+', description: 'Active Members' },
        { title: '50+', description: 'Weekly Classes' },
        { title: '15+', description: 'Expert Trainers' }
      ]},
      { id: 'pricing', type: 'pricing', title: 'Membership Plans', items: [
        { title: 'Basic', description: '$29/month - Gym access', icon: '💳' },
        { title: 'Unlimited', description: '$59/month - All classes', icon: '✨' },
        { title: 'Personal', description: '$99/month - 1-on-1 training', icon: '👤' }
      ]},
      { id: 'cta', type: 'cta', title: 'Start Your Journey Today', subtitle: 'First week is completely free', buttonText: 'Claim Free Trial', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#dc2626',
      secondaryColor: '#ea580c',
      accentColor: '#facc15',
      font: 'Inter',
      borderRadius: '16px',
      layout: 'grid'
    }
  },
  {
    id: 'portfolio',
    name: 'Creative Portfolio',
    category: ['portfolio', 'designer', 'artist', 'creative', 'photographer', 'agency'],
    description: 'Stunning portfolio showcase with gallery and about',
    preview: '🎨',
    sections: [
      { id: 'hero', type: 'hero', title: 'Creative Vision', subtitle: 'Digital designer crafting immersive experiences', buttonText: 'View Work', buttonLink: '#gallery' },
      { id: 'about', type: 'about', title: 'About Me', subtitle: 'Design is not just what it looks like. Design is how it works.', content: 'With over 8 years of experience in digital design, I create meaningful experiences that connect brands with their audiences. Specializing in UI/UX, branding, and creative direction.' },
      { id: 'gallery', type: 'gallery', title: 'Selected Works', items: [
        { title: 'Brand Identity', description: 'Complete rebrand for tech startup' },
        { title: 'Mobile App', description: 'Fitness tracking application' },
        { title: 'Web Platform', description: 'E-commerce experience' },
        { title: 'Campaign', description: 'Multi-channel marketing' }
      ]},
      { id: 'testimonials', type: 'testimonials', title: 'Client Love', items: [
        { title: 'Sarah Johnson', description: 'Incredible attention to detail and creative vision' },
        { title: 'Michael Chen', description: 'Transformed our brand completely' },
        { title: 'Emily Davis', description: 'A true professional, highly recommend' }
      ]},
      { id: 'cta', type: 'cta', title: 'Let\'s Work Together', subtitle: 'Have a project in mind? Let\'s create something amazing.', buttonText: 'Get in Touch', buttonLink: 'mailto:hello@example.com' }
    ],
    styles: {
      primaryColor: '#7c3aed',
      secondaryColor: '#a855f7',
      accentColor: '#ec4899',
      font: 'Playfair Display',
      borderRadius: '0px',
      layout: 'split'
    }
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    category: ['shop', 'store', 'ecommerce', 'product', 'fashion', 'retail'],
    description: 'Modern e-commerce landing with product showcase',
    preview: '🛍️',
    sections: [
      { id: 'hero', type: 'hero', title: 'Shop the Latest Trends', subtitle: 'Curated collections for the modern lifestyle. Free shipping on orders over $50.', buttonText: 'Shop Now', buttonLink: '#products' },
      { id: 'features', type: 'features', title: 'Why Shop With Us', items: [
        { title: 'Free Shipping', description: 'On all orders over $50', icon: '📦' },
        { title: 'Easy Returns', description: '30-day hassle-free returns', icon: '↩️' },
        { title: 'Secure Checkout', description: '256-bit SSL encryption', icon: '🔐' }
      ]},
      { id: 'gallery', type: 'gallery', title: 'Featured Products', items: [
        { title: 'Minimalist Watch', description: '$129.00' },
        { title: 'Leather Bag', description: '$249.00' },
        { title: 'Wireless Earbuds', description: '$79.00' },
        { title: 'Desk Lamp', description: '$59.00' }
      ]},
      { id: 'testimonials', type: 'testimonials', title: 'What Customers Say', items: [
        { title: 'Alex Thompson', description: 'Amazing quality and fast delivery!' },
        { title: 'Jessica Lee', description: 'Love the minimalist aesthetic' },
        { title: 'David Kim', description: 'Customer service is outstanding' }
      ]},
      { id: 'cta', type: 'cta', title: 'Join 50,000+ Happy Customers', subtitle: 'Subscribe for exclusive offers and new arrivals', buttonText: 'Subscribe', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#0ea5e9',
      secondaryColor: '#06b6d4',
      accentColor: '#f43f5e',
      font: 'Inter',
      borderRadius: '8px',
      layout: 'grid'
    }
  },
  {
    id: 'consultant',
    name: 'Consultant',
    category: ['consulting', 'business', 'finance', 'coach', 'advisor', 'professional'],
    description: 'Professional consultant page with services and credentials',
    preview: '💼',
    sections: [
      { id: 'hero', type: 'hero', title: 'Strategic Business Solutions', subtitle: 'Expert consulting to help your business grow. 15+ years of industry experience.', buttonText: 'Book Consultation', buttonLink: '#contact' },
      { id: 'about', type: 'about', title: 'About Me', subtitle: 'Turning challenges into opportunities', content: 'I help businesses navigate complex challenges and unlock their full potential. With a track record of driving $100M+ in revenue growth for Fortune 500 companies, I bring strategic insight to every engagement.' },
      { id: 'features', type: 'features', title: 'Services', items: [
        { title: 'Strategy', description: 'Data-driven business strategy', icon: '📊' },
        { title: 'Operations', description: 'Process optimization', icon: '⚙️' },
        { title: 'Growth', description: 'Revenue acceleration', icon: '📈' }
      ]},
      { id: 'stats', type: 'stats', title: 'Results That Speak', items: [
        { title: '200+', description: 'Clients Served' },
        { title: '$100M+', description: 'Revenue Generated' },
        { title: '15+', description: 'Years Experience' }
      ]},
      { id: 'contact', type: 'contact', title: 'Get Started', subtitle: 'Schedule your free 30-minute strategy call', buttonText: 'Schedule Call', buttonLink: 'mailto:consult@example.com' }
    ],
    styles: {
      primaryColor: '#1e293b',
      secondaryColor: '#475569',
      accentColor: '#3b82f6',
      font: 'Inter',
      borderRadius: '4px',
      layout: 'centered'
    }
  }
];

export function getTemplateById(id: string): PageTemplate | undefined {
  return templates.find(t => t.id === id);
}

export function getTemplatesByCategory(category: string): PageTemplate[] {
  return templates.filter(t => t.category.includes(category.toLowerCase()));
}

export function matchTemplateToPrompt(prompt: string): PageTemplate {
  const lowerPrompt = prompt.toLowerCase();
  
  const categoryScores: Record<string, number> = {};
  
  for (const template of templates) {
    let score = 0;
    for (const category of template.category) {
      if (lowerPrompt.includes(category)) {
        score += 2;
      }
      // Partial matches
      const words = category.split(' ');
      for (const word of words) {
        if (word.length > 3 && lowerPrompt.includes(word)) {
          score += 0.5;
        }
      }
    }
    // Industry keywords
    const industryMap: Record<string, string[]> = {
      'food': ['restaurant', 'food', 'cafe', 'coffee', 'eat', 'dining', 'menu', 'kitchen', 'bakery', 'bar', 'pub'],
      'fitness': ['gym', 'fitness', 'workout', 'health', 'sports', 'yoga', 'exercise', 'training', 'club'],
      'tech': ['saas', 'software', 'app', 'tech', 'startup', 'platform', 'digital', 'ai', 'cloud', 'api'],
      'creative': ['portfolio', 'designer', 'artist', 'creative', 'photographer', 'agency', 'studio', 'art', 'design'],
      'shop': ['shop', 'store', 'ecommerce', 'product', 'fashion', 'retail', 'sell', 'buy', 'cart'],
      'business': ['consulting', 'business', 'finance', 'coach', 'advisor', 'professional', 'corporate', 'service']
    };
    
    for (const [cat, keywords] of Object.entries(industryMap)) {
      for (const keyword of keywords) {
        if (lowerPrompt.includes(keyword)) {
          const matchingTemplates = templates.filter(t => t.category.includes(cat));
          for (const mt of matchingTemplates) {
            categoryScores[mt.id] = (categoryScores[mt.id] || 0) + 1;
          }
        }
      }
    }
  }
  
  let bestMatch = templates[0];
  let bestScore = 0;
  
  for (const template of templates) {
    const score = categoryScores[template.id] || 0;
    if (score > bestScore) {
      bestScore = score;
      bestMatch = template;
    }
  }
  
  return bestMatch;
}
