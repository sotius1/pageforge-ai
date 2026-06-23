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
    id: 'nonprofit',
    name: 'Nonprofit',
    category: ['nonprofit', 'charity', 'ngo', 'cause', 'donation', 'fundraising'],
    description: 'Impact-driven nonprofit page with mission and donation call',
    preview: '❤️',
    sections: [
      { id: 'hero', type: 'hero', title: 'Making a Difference Together', subtitle: 'Join us in creating lasting change. Every contribution counts towards a better world.', buttonText: 'Donate Now', buttonLink: '#donate' },
      { id: 'about', type: 'about', title: 'Our Mission', subtitle: 'Driven by compassion, guided by impact', content: "We are a global community of changemakers dedicated to solving the world's most pressing challenges. Since our founding, we have impacted over 1 million lives across 40 countries through education, healthcare, and sustainable development programs." },
      { id: 'features', type: 'features', title: 'Our Programs', items: [
        { title: 'Education', description: 'Building schools and training teachers', icon: '📚' },
        { title: 'Healthcare', description: 'Providing medical care to communities', icon: '🏥' },
        { title: 'Environment', description: 'Protecting ecosystems and wildlife', icon: '🌍' }
      ]},
      { id: 'stats', type: 'stats', title: 'Our Impact', items: [
        { title: '1M+', description: 'Lives Impacted' },
        { title: '40', description: 'Countries' },
        { title: '$50M+', description: 'Funds Raised' }
      ]},
      { id: 'cta', type: 'cta', title: 'Join the Movement', subtitle: 'Your generosity creates ripples of change', buttonText: 'Make a Donation', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#dc2626',
      secondaryColor: '#ef4444',
      accentColor: '#fbbf24',
      font: 'Inter',
      borderRadius: '12px',
      layout: 'centered'
    }
  },
  {
    id: 'event',
    name: 'Event',
    category: ['event', 'conference', 'meetup', 'festival', 'wedding', 'party', 'summit'],
    description: 'Dynamic event page with schedule and registration',
    preview: '🎉',
    sections: [
      { id: 'hero', type: 'hero', title: 'Tech Summit 2026', subtitle: 'The premier gathering of innovators, builders, and visionaries. Three days of inspiration.', buttonText: 'Register Now', buttonLink: '#register' },
      { id: 'features', type: 'features', title: 'What to Expect', items: [
        { title: 'Keynote Speakers', description: 'Industry leaders sharing insights', icon: '🎤' },
        { title: 'Workshops', description: 'Hands-on learning sessions', icon: '🛠️' },
        { title: 'Networking', description: 'Connect with 500+ professionals', icon: '🤝' }
      ]},
      { id: 'stats', type: 'stats', title: 'Event Highlights', items: [
        { title: '50+', description: 'Speakers' },
        { title: '500+', description: 'Attendees' },
        { title: '30+', description: 'Workshops' }
      ]},
      { id: 'cta', type: 'cta', title: 'Secure Your Spot', subtitle: "Early bird pricing ends soon. Don't miss out.", buttonText: 'Get Tickets', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#7c3aed',
      secondaryColor: '#a855f7',
      accentColor: '#fbbf24',
      font: 'Inter',
      borderRadius: '16px',
      layout: 'grid'
    }
  },
  {
    id: 'real-estate',
    name: 'Real Estate',
    category: ['real estate', 'property', 'housing', 'apartment', 'rent', 'home', 'mortgage'],
    description: 'Premium real estate listing with property showcase',
    preview: '🏠',
    sections: [
      { id: 'hero', type: 'hero', title: 'Find Your Dream Home', subtitle: 'Luxury properties in the most desirable neighborhoods. Your perfect home awaits.', buttonText: 'Schedule Viewing', buttonLink: '#contact' },
      { id: 'features', type: 'features', title: 'Why Choose Us', items: [
        { title: 'Curated Listings', description: 'Hand-picked premium properties', icon: '🏡' },
        { title: 'Expert Agents', description: 'Dedicated real estate professionals', icon: '👔' },
        { title: 'Seamless Process', description: 'From search to closing, we handle everything', icon: '✅' }
      ]},
      { id: 'gallery', type: 'gallery', title: 'Featured Properties', items: [
        { title: 'Modern Villa', description: '4 bed, 3 bath, 2,500 sqft' },
        { title: 'City Penthouse', description: '3 bed, 2 bath, 1,800 sqft' },
        { title: 'Suburban Home', description: '5 bed, 4 bath, 3,200 sqft' },
        { title: 'Beachfront Condo', description: '2 bed, 2 bath, 1,400 sqft' }
      ]},
      { id: 'contact', type: 'contact', title: 'Start Your Journey', subtitle: 'Let us help you find the property of your dreams', buttonText: 'Contact an Agent', buttonLink: 'tel:+1234567890' }
    ],
    styles: {
      primaryColor: '#0369a1',
      secondaryColor: '#0ea5e9',
      accentColor: '#f59e0b',
      font: 'Inter',
      borderRadius: '8px',
      layout: 'split'
    }
  },
  {
    id: 'education',
    name: 'Education',
    category: ['education', 'school', 'course', 'learning', 'university', 'academy', 'training', 'bootcamp'],
    description: 'Modern education platform with courses and enrollment',
    preview: '🎓',
    sections: [
      { id: 'hero', type: 'hero', title: 'Learn Without Limits', subtitle: 'World-class courses taught by industry experts. Start learning today, transform your career tomorrow.', buttonText: 'Explore Courses', buttonLink: '#courses' },
      { id: 'features', type: 'features', title: 'Why Learn With Us', items: [
        { title: 'Expert Instructors', description: 'Learn from industry professionals', icon: '👨‍🏫' },
        { title: 'Flexible Schedule', description: 'Learn at your own pace', icon: '⏰' },
        { title: 'Certificates', description: 'Earn recognized credentials', icon: '📜' }
      ]},
      { id: 'stats', type: 'stats', title: 'Our Community', items: [
        { title: '50K+', description: 'Students' },
        { title: '200+', description: 'Courses' },
        { title: '95%', description: 'Satisfaction Rate' }
      ]},
      { id: 'pricing', type: 'pricing', title: 'Choose Your Plan', subtitle: 'Invest in your future', items: [
        { title: 'Basic', description: '$9.99/month', icon: '📚' },
        { title: 'Premium', description: '$19.99/month', icon: '⭐' },
        { title: 'Enterprise', description: 'Custom', icon: '🏢' }
      ]},
      { id: 'cta', type: 'cta', title: 'Start Learning Today', subtitle: 'Join 50,000+ students already learning with us', buttonText: 'Get Started Free', buttonLink: '#' }
    ],
    styles: {
      primaryColor: '#059669',
      secondaryColor: '#10b981',
      accentColor: '#f59e0b',
      font: 'Inter',
      borderRadius: '12px',
      layout: 'centered'
    }
  },
  {
    id: 'medical',
    name: 'Medical',
    category: ['medical', 'health', 'clinic', 'doctor', 'hospital', 'dental', 'wellness', 'therapy'],
    description: 'Professional medical clinic page with services and booking',
    preview: '🏥',
    sections: [
      { id: 'hero', type: 'hero', title: 'Your Health, Our Priority', subtitle: 'Compassionate care powered by advanced medical technology. Book your appointment today.', buttonText: 'Book Appointment', buttonLink: '#booking' },
      { id: 'about', type: 'about', title: 'About Our Clinic', subtitle: 'Dedicated to your wellbeing since 2005', content: 'Our team of board-certified physicians and specialists provides comprehensive healthcare services. We combine cutting-edge technology with personalized care to ensure the best outcomes for every patient.' },
      { id: 'features', type: 'features', title: 'Our Services', items: [
        { title: 'General Practice', description: 'Preventive and routine care', icon: '🩺' },
        { title: 'Specialist Care', description: 'Expert consultations across specialties', icon: '🔬' },
        { title: 'Telehealth', description: 'Virtual visits from anywhere', icon: '💻' }
      ]},
      { id: 'stats', type: 'stats', title: 'Trusted by Patients', items: [
        { title: '25K+', description: 'Happy Patients' },
        { title: '15+', description: 'Years Experience' },
        { title: '98%', description: 'Satisfaction Rate' }
      ]},
      { id: 'contact', type: 'contact', title: 'Get In Touch', subtitle: "We're here to help. Schedule your visit today.", buttonText: 'Contact Us', buttonLink: 'tel:+1234567890' }
    ],
    styles: {
      primaryColor: '#0891b2',
      secondaryColor: '#06b6d4',
      accentColor: '#14b8a6',
      font: 'Inter',
      borderRadius: '16px',
      layout: 'split'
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
