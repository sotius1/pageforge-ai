import { PageTemplate, TemplateSection, TemplateStyles, getTemplateById, matchTemplateToPrompt } from './templates';

export interface GeneratedPage {
  id: string;
  templateId: string;
  title: string;
  sections: TemplateSection[];
  styles: TemplateStyles;
  html: string;
  prompt: string;
  createdAt: Date;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

function personalizeSection(section: TemplateSection, prompt: string): TemplateSection {
  const lowerPrompt = prompt.toLowerCase();
  const personalized = { ...section };
  
  // Extract potential business name from prompt
  const words = prompt.split(' ').filter(w => w.length > 3 && !['the', 'for', 'and', 'with', 'that', 'this', 'need', 'want', 'looking', 'create', 'build', 'make', 'design', 'landing', 'page', 'website', 'site', 'modern', 'beautiful', 'professional', 'simple', 'elegant', 'clean'].includes(w.toLowerCase()));
  
  // If the prompt mentions a specific industry, personalize titles
  if (lowerPrompt.includes('coffee') || lowerPrompt.includes('cafe')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Premium Coffee Experience';
      personalized.subtitle = 'Artisan roasts, cozy atmosphere, and the perfect cup every time.';
      personalized.buttonText = 'Order Now';
    }
  } else if (lowerPrompt.includes('fitness') || lowerPrompt.includes('gym') || lowerPrompt.includes('workout')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Achieve Your Goals';
      personalized.subtitle = 'World-class facilities and expert trainers to help you become the best version of yourself.';
      personalized.buttonText = 'Start Free Trial';
    }
  } else if (lowerPrompt.includes('saas') || lowerPrompt.includes('software') || lowerPrompt.includes('app')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Ship Faster, Scale Smarter';
      personalized.subtitle = 'The all-in-one platform that helps teams build, deploy, and grow their products.';
      personalized.buttonText = 'Get Started Free';
    }
  } else if (lowerPrompt.includes('restaurant') || lowerPrompt.includes('dining')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Culinary Excellence';
      personalized.subtitle = 'A dining experience that celebrates fresh, local ingredients and timeless recipes.';
      personalized.buttonText = 'Reserve a Table';
    }
  } else if (lowerPrompt.includes('portfolio') || lowerPrompt.includes('designer') || lowerPrompt.includes('creative')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Design That Speaks';
      personalized.subtitle = 'Crafting digital experiences that captivate and convert.';
      personalized.buttonText = 'View My Work';
    }
  } else if (lowerPrompt.includes('shop') || lowerPrompt.includes('store') || lowerPrompt.includes('ecommerce')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Discover Something New';
      personalized.subtitle = 'Curated products for the modern lifestyle. Quality you can trust.';
      personalized.buttonText = 'Shop Collection';
    }
  } else if (lowerPrompt.includes('consult') || lowerPrompt.includes('business') || lowerPrompt.includes('coach')) {
    if (personalized.type === 'hero') {
      personalized.title = 'Expert Guidance';
      personalized.subtitle = 'Strategic solutions to help your business thrive in today\'s competitive landscape.';
      personalized.buttonText = 'Book a Call';
    }
  }
  
  return personalized;
}

function personalizeStyles(prompt: string): TemplateStyles {
  const lowerPrompt = prompt.toLowerCase();
  let styles: TemplateStyles = {
    primaryColor: '#6366f1',
    secondaryColor: '#8b5cf6',
    accentColor: '#f472b6',
    font: 'Inter',
    borderRadius: '12px',
    layout: 'centered'
  };
  
  if (lowerPrompt.includes('eco') || lowerPrompt.includes('green') || lowerPrompt.includes('nature') || lowerPrompt.includes('sustainable')) {
    styles = { ...styles, primaryColor: '#059669', secondaryColor: '#10b981', accentColor: '#34d399' };
  } else if (lowerPrompt.includes('luxury') || lowerPrompt.includes('premium') || lowerPrompt.includes('elegant')) {
    styles = { ...styles, primaryColor: '#1a1a2e', secondaryColor: '#16213e', accentColor: '#c9a227' };
  } else if (lowerPrompt.includes('playful') || lowerPrompt.includes('fun') || lowerPrompt.includes('colorful') || lowerPrompt.includes('kids')) {
    styles = { ...styles, primaryColor: '#ec4899', secondaryColor: '#f472b6', accentColor: '#fbbf24' };
  } else if (lowerPrompt.includes('minimal') || lowerPrompt.includes('simple') || lowerPrompt.includes('clean')) {
    styles = { ...styles, primaryColor: '#171717', secondaryColor: '#525252', accentColor: '#ffffff' };
  } else if (lowerPrompt.includes('ocean') || lowerPrompt.includes('blue') || lowerPrompt.includes('water')) {
    styles = { ...styles, primaryColor: '#0284c7', secondaryColor: '#0ea5e9', accentColor: '#67e8f9' };
  } else if (lowerPrompt.includes('sunset') || lowerPrompt.includes('warm') || lowerPrompt.includes('orange')) {
    styles = { ...styles, primaryColor: '#ea580c', secondaryColor: '#f97316', accentColor: '#fbbf24' };
  }
  
  return styles;
}

export function generatePage(prompt: string, templateId?: string): GeneratedPage {
  let template: PageTemplate;
  
  if (templateId) {
    const found = getTemplateById(templateId);
    if (found) {
      template = found;
    } else {
      template = matchTemplateToPrompt(prompt);
    }
  } else {
    template = matchTemplateToPrompt(prompt);
  }
  
  const personalizedSections = template.sections.map(section => 
    personalizeSection(section, prompt)
  );
  
  const styles = personalizeStyles(prompt);
  
  const page: GeneratedPage = {
    id: generateId(),
    templateId: template.id,
    title: prompt.split(' ').slice(0, 5).join(' ') + ' - Landing Page',
    sections: personalizedSections,
    styles,
    html: generateHTML({ ...template, sections: personalizedSections, styles }, prompt.split(' ').slice(0, 5).join(' ') + ' - Landing Page'),
    prompt,
    createdAt: new Date()
  };
  
  return page;
}

export function generateHTML(page: PageTemplate, title: string): string {
  const sectionsHTML = page.sections.map(section => {
    switch (section.type) {
      case 'hero':
        return `
          <section class="hero" style="background: linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor});">
            <div class="container">
              <h1>${section.title}</h1>
              <p>${section.subtitle}</p>
              <a href="${section.buttonLink}" class="btn-primary" style="background: ${page.styles.accentColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText}</a>
            </div>
          </section>`;
      case 'features':
        return `
          <section class="features" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <div class="grid">
                ${(section.items || []).map(item => `
                  <div class="card" style="border-radius: ${page.styles.borderRadius}; border: 1px solid rgba(255,255,255,0.1);">
                    <div class="icon">${item.icon || '✨'}</div>
                    <h3 style="color: ${page.styles.primaryColor};">${item.title}</h3>
                    <p style="color: #cbd5e1;">${item.description}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
      case 'about':
        return `
          <section class="about" style="background: linear-gradient(180deg, #0f172a, #1e293b);">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <p style="color: #cbd5e1; max-width: 800px; margin: 0 auto;">${section.content}</p>
            </div>
          </section>`;
      case 'gallery':
        return `
          <section class="gallery" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <div class="grid">
                ${(section.items || []).map(item => `
                  <div class="card" style="border-radius: ${page.styles.borderRadius};">
                    <div class="placeholder-image" style="background: linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor});"></div>
                    <h3 style="color: ${page.styles.primaryColor};">${item.title}</h3>
                    <p style="color: #94a3b8;">${item.description}</p>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
      case 'stats':
        return `
          <section class="stats" style="background: linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor});">
            <div class="container">
              <div class="grid">
                ${(section.items || []).map(item => `
                  <div class="stat">
                    <div class="stat-value">${item.title}</div>
                    <div class="stat-label">${item.description}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
      case 'pricing':
        return `
          <section class="pricing" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <div class="grid">
                ${(section.items || []).map((item, i) => `
                  <div class="card pricing-card ${i === 1 ? 'featured' : ''}" style="border-radius: ${page.styles.borderRadius}; ${i === 1 ? `border: 2px solid ${page.styles.accentColor};` : ''}">
                    <div class="icon">${item.icon || '📦'}</div>
                    <h3 style="color: ${page.styles.primaryColor};">${item.title}</h3>
                    <p class="price" style="color: ${page.styles.accentColor};">${item.description}</p>
                    <a href="#" class="btn-secondary" style="border-radius: ${page.styles.borderRadius};">Choose Plan</a>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
      case 'testimonials':
        return `
          <section class="testimonials" style="background: linear-gradient(180deg, #1e293b, #0f172a);">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <div class="grid">
                ${(section.items || []).map(item => `
                  <div class="card testimonial" style="border-radius: ${page.styles.borderRadius};">
                    <p style="color: #cbd5e1;">"${item.description}"</p>
                    <strong style="color: ${page.styles.accentColor};">${item.title}</strong>
                  </div>
                `).join('')}
              </div>
            </div>
          </section>`;
      case 'cta':
        return `
          <section class="cta" style="background: linear-gradient(135deg, ${page.styles.secondaryColor}, ${page.styles.primaryColor});">
            <div class="container">
              <h2>${section.title}</h2>
              <p>${section.subtitle}</p>
              <a href="${section.buttonLink}" class="btn-primary" style="background: ${page.styles.accentColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText}</a>
            </div>
          </section>`;
      case 'contact':
        return `
          <section class="contact" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <a href="${section.buttonLink}" class="btn-primary" style="background: ${page.styles.primaryColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText}</a>
            </div>
          </section>`;
      default:
        return '';
    }
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: ${page.styles.font === 'Playfair Display' ? "'Playfair Display', serif" : "'Inter', sans-serif"}; background: #0f172a; color: #f8fafc; line-height: 1.6; }
    .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
    section { padding: 5rem 0; }
    h1 { font-size: 3.5rem; font-weight: 700; margin-bottom: 1.5rem; line-height: 1.1; }
    h2 { font-size: 2.5rem; font-weight: 700; margin-bottom: 1rem; text-align: center; }
    h3 { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.5rem; }
    p { font-size: 1.125rem; margin-bottom: 1rem; }
    .hero { text-align: center; color: white; }
    .hero h1 { color: white; }
    .hero p { color: rgba(255,255,255,0.8); font-size: 1.25rem; max-width: 700px; margin: 0 auto 2rem; }
    .btn-primary { display: inline-block; padding: 1rem 2.5rem; font-size: 1.125rem; font-weight: 600; text-decoration: none; border-radius: ${page.styles.borderRadius}; color: white; transition: transform 0.2s, box-shadow 0.2s; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.3); }
    .btn-secondary { display: inline-block; padding: 0.75rem 1.5rem; font-size: 1rem; font-weight: 500; text-decoration: none; border-radius: ${page.styles.borderRadius}; color: #f8fafc; border: 1px solid rgba(255,255,255,0.2); transition: all 0.2s; }
    .btn-secondary:hover { background: rgba(255,255,255,0.1); }
    .card { background: rgba(255,255,255,0.03); padding: 2rem; border: 1px solid rgba(255,255,255,0.08); transition: transform 0.2s, border-color 0.2s; }
    .card:hover { transform: translateY(-4px); border-color: ${page.styles.primaryColor}; }
    .icon { font-size: 2.5rem; margin-bottom: 1rem; }
    .pricing-card { text-align: center; }
    .pricing-card.featured { transform: scale(1.05); }
    .price { font-size: 2.5rem; font-weight: 700; margin: 1rem 0; }
    .stat-value { font-size: 3rem; font-weight: 700; color: white; }
    .stat-label { color: rgba(255,255,255,0.7); font-size: 1.125rem; }
    .testimonial { font-style: italic; }
    .testimonial p { color: #cbd5e1; font-size: 1.125rem; margin-bottom: 1.5rem; }
    .placeholder-image { height: 200px; border-radius: ${page.styles.borderRadius}; margin-bottom: 1rem; }
    .stats .grid { text-align: center; }
    @media (max-width: 768px) {
      h1 { font-size: 2.5rem; }
      h2 { font-size: 2rem; }
      section { padding: 3rem 0; }
      .pricing-card.featured { transform: none; }
    }
  </style>
</head>
<body>
${sectionsHTML}
</body>
</html>`;
}

export function exportAsReact(page: GeneratedPage): string {
  const components = page.sections.map((section, index) => {
    const sectionName = section.type.charAt(0).toUpperCase() + section.type.slice(1);
    return `
      {/* ${sectionName} Section */}
      <section className="py-20 ${section.type === 'hero' || section.type === 'cta' || section.type === 'stats' ? 'text-center' : ''}" style={sectionStyles.${section.type}}>
        <div className="max-w-6xl mx-auto px-6">
          ${section.type === 'hero' ? `
            <h1 className="text-5xl font-bold mb-6" style={{ color: 'white' }}>${section.title}</h1>
            <p className="text-xl mb-8 opacity-80 max-w-2xl mx-auto">${section.subtitle}</p>
            <a href="${section.buttonLink}" className="inline-block px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105" style={{ background: '${page.styles.accentColor}' }}>
              ${section.buttonText}
            </a>
          ` : ''}
          ${section.type === 'features' ? `
            <h2 className="text-4xl font-bold mb-4" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
            <p className="text-lg mb-12 opacity-70">${section.subtitle}</p>
            <div className="grid md:grid-cols-3 gap-8">
              ${(section.items || []).map(item => `
                <div className="p-6 rounded-xl border border-white/10 bg-white/5 hover:border-white/20 transition-all">
                  <div className="text-4xl mb-4">${item.icon}</div>
                  <h3 className="text-xl font-semibold mb-2" style={{ color: '${page.styles.primaryColor}' }}>${item.title}</h3>
                  <p className="opacity-70">${item.description}</p>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </section>`;
  }).join('\n');

  return `import React from 'react';

export default function GeneratedPage() {
  return (
    <div className="min-h-screen" style={{ background: '#0f172a', color: '#f8fafc' }}>
${components}
    </div>
  );
}`;
}

export function exportAsNextJS(page: GeneratedPage): string {
  const components = page.sections.map((section, index) => {
    switch (section.type) {
      case 'hero':
        return `
      {/* Hero Section */}
      <section className="relative py-32 text-center" style={{ background: 'linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor})' }}>
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">${section.title}</h1>
          <p className="text-xl md:text-2xl mb-10 text-white/80">${section.subtitle}</p>
          <a href="${section.buttonLink}" className="inline-block px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105" style={{ background: '${page.styles.accentColor}', color: 'white' }}>
            ${section.buttonText}
          </a>
        </div>
      </section>`;
      case 'features':
        return `
      {/* Features Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <p className="text-lg mb-16 text-center text-slate-400">${section.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8">
            ${(section.items || []).map(item => `
              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-all">
                <div className="text-4xl mb-4">${item.icon}</div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '${page.styles.primaryColor}' }}>${item.title}</h3>
                <p className="text-slate-400">${item.description}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      case 'stats':
        return `
      {/* Stats Section */}
      <section className="py-20" style={{ background: 'linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor})' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            ${(section.items || []).map(item => `
              <div>
                <div className="text-5xl font-bold mb-2">${item.title}</div>
                <div className="text-white/70 text-lg">${item.description}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      case 'pricing':
        return `
      {/* Pricing Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4 text-center" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <p className="text-lg mb-16 text-center text-slate-400">${section.subtitle}</p>
          <div className="grid md:grid-cols-3 gap-8">
            ${(section.items || []).map((item, i) => `
              <div key={i} className={\`p-8 rounded-2xl border bg-slate-900/50 text-center ${i === 1 ? 'border-2 scale-105' : 'border-slate-800'}\`} style=${i === 1 ? { borderColor: '${page.styles.accentColor}' } : {}}>
                <div className="text-4xl mb-4">${item.icon}</div>
                <h3 className="text-xl font-semibold mb-2" style={{ color: '${page.styles.primaryColor}' }}>${item.title}</h3>
                <div className="text-3xl font-bold my-4" style={{ color: '${page.styles.accentColor}' }}>${item.description}</div>
                <button className="w-full py-3 rounded-lg font-medium transition-all hover:opacity-90" style={{ background: '${page.styles.primaryColor}', color: 'white' }}>
                  Choose Plan
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      case 'cta':
        return `
      {/* CTA Section */}
      <section className="py-24 text-center" style={{ background: 'linear-gradient(135deg, ${page.styles.secondaryColor}, ${page.styles.primaryColor})' }}>
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6 text-white">${section.title}</h2>
          <p className="text-xl mb-10 text-white/80">${section.subtitle}</p>
          <a href="${section.buttonLink}" className="inline-block px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105" style={{ background: '${page.styles.accentColor}', color: 'white' }}>
            ${section.buttonText}
          </a>
        </div>
      </section>`;
      case 'about':
        return `
      {/* About Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <p className="text-lg mb-6 text-slate-400">${section.subtitle}</p>
          <p className="text-lg text-slate-300 leading-relaxed">${section.content}</p>
        </div>
      </section>`;
      case 'gallery':
        return `
      {/* Gallery Section */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            ${(section.items || []).map((item, i) => `
              <div key={i} className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900/50">
                <div className="h-48" style={{ background: 'linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor})' }}></div>
                <div className="p-4">
                  <h3 className="font-semibold mb-1" style={{ color: '${page.styles.primaryColor}' }}>${item.title}</h3>
                  <p className="text-sm text-slate-400">${item.description}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      case 'testimonials':
        return `
      {/* Testimonials Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            ${(section.items || []).map((item, i) => `
              <div key={i} className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50">
                <p className="text-slate-300 mb-4 italic">"${item.description}"</p>
                <strong style={{ color: '${page.styles.accentColor}' }}>${item.title}</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </section>`;
      case 'contact':
        return `
      {/* Contact Section */}
      <section className="py-24 bg-slate-950 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4" style={{ color: '${page.styles.primaryColor}' }}>${section.title}</h2>
          <p className="text-lg mb-8 text-slate-400">${section.subtitle}</p>
          <a href="${section.buttonLink}" className="inline-block px-8 py-4 rounded-xl font-semibold text-lg transition-all hover:scale-105" style={{ background: '${page.styles.primaryColor}', color: 'white' }}>
            ${section.buttonText}
          </a>
        </div>
      </section>`;
      default:
        return '';
    }
  }).join('');

  return `import React from 'react';
import './globals.css';

export const metadata = {
  title: '${page.title}',
  description: '${page.prompt}',
};

export default function Page() {
  return (
    <div className="min-h-screen" style={{ background: '#0f172a', color: '#f8fafc' }}>
${components}
    </div>
  );
}`;
}

// In-memory store for generated pages (in production, use a database)
const generatedPages: Map<string, GeneratedPage> = new Map();

export function saveGeneratedPage(page: GeneratedPage): void {
  generatedPages.set(page.id, page);
}

export function getGeneratedPage(id: string): GeneratedPage | undefined {
  return generatedPages.get(id);
}

export function getAllGeneratedPages(): GeneratedPage[] {
  return Array.from(generatedPages.values());
}

export { matchTemplateToPrompt } from './templates';
