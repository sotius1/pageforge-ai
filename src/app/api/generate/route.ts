import { NextRequest, NextResponse } from 'next/server';
import { generatePage, saveGeneratedPage, matchTemplateToPrompt } from '@/lib/generator';
import { generatePageContent, isAIAvailable } from '@/lib/ai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, templateId } = body;
    
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length < 3) {
      return NextResponse.json(
        { error: 'Please provide a prompt with at least 3 characters' },
        { status: 400 }
      );
    }
    
    // Simulate AI processing time for better UX
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    
    let page;
    const useAI = isAIAvailable();
    
    if (useAI) {
      try {
        const aiContent = await generatePageContent({ prompt: prompt.trim(), templateId });
        const template = templateId ? matchTemplateToPrompt(prompt.trim()) : matchTemplateToPrompt(prompt.trim());
        
        // Merge AI-generated content with template structure
        page = generatePage(prompt.trim(), template.id);
        
        // Override with AI-generated content where available
        if (aiContent.title) page.title = aiContent.title;
        if (aiContent.suggestedStyles) {
          page.styles = { ...page.styles, ...aiContent.suggestedStyles };
        }
        
        // Update hero section with AI content
        const heroSection = page.sections.find(s => s.type === 'hero');
        if (heroSection && aiContent.title) {
          heroSection.title = aiContent.title;
          heroSection.subtitle = aiContent.subtitle || heroSection.subtitle;
        }
        
        // Regenerate HTML with updated content
        page.html = generatePageHTML(page);
      } catch (aiError) {
        console.error('AI generation failed, falling back to template:', aiError);
        page = generatePage(prompt.trim(), templateId);
      }
    } else {
      page = generatePage(prompt.trim(), templateId);
    }
    
    saveGeneratedPage(page);
    
    return NextResponse.json({
      success: true,
      page: {
        id: page.id,
        title: page.title,
        templateId: page.templateId,
        sections: page.sections,
        styles: page.styles,
        html: page.html,
        prompt: page.prompt,
        createdAt: page.createdAt,
        aiPowered: useAI
      }
    });
  } catch (error) {
    console.error('Generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate page. Please try again.' },
      { status: 500 }
    );
  }
}

function generatePageHTML(page: any): string {
  const sectionsHTML = page.sections.map((section: any) => {
    switch (section.type) {
      case 'hero':
        return `
          <section class="hero" style="background: linear-gradient(135deg, ${page.styles.primaryColor}, ${page.styles.secondaryColor});">
            <div class="container">
              <h1>${section.title}</h1>
              <p>${section.subtitle}</p>
              <a href="${section.buttonLink || '#'}" class="btn-primary" style="background: ${page.styles.accentColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText || 'Get Started'}</a>
            </div>
          </section>`;
      case 'features':
        return `
          <section class="features" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <div class="grid">
                ${(section.items || []).map((item: any) => `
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
                ${(section.items || []).map((item: any) => `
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
                ${(section.items || []).map((item: any) => `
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
                ${(section.items || []).map((item: any, i: number) => `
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
                ${(section.items || []).map((item: any) => `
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
              <a href="${section.buttonLink || '#'}" class="btn-primary" style="background: ${page.styles.accentColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText || 'Get Started'}</a>
            </div>
          </section>`;
      case 'contact':
        return `
          <section class="contact" style="background: #0f172a;">
            <div class="container">
              <h2 style="color: ${page.styles.primaryColor};">${section.title}</h2>
              <p style="color: #94a3b8;">${section.subtitle}</p>
              <a href="${section.buttonLink || '#'}" class="btn-primary" style="background: ${page.styles.primaryColor}; border-radius: ${page.styles.borderRadius};">${section.buttonText || 'Contact Us'}</a>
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
  <title>${page.title}</title>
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
