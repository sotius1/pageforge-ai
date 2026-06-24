import OpenAI from 'openai';

export interface AIGenerationOptions {
  prompt: string;
  templateId?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface AIGeneratedContent {
  title: string;
  subtitle: string;
  sections: Array<{
    type: string;
    title: string;
    content: string;
    items?: Array<{ title: string; description: string }>;
  }>;
  suggestedStyles: {
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
  };
}

function getOpenAIClient(): OpenAI | null {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;
  return new OpenAI({ apiKey });
}

const INDUSTRY_PROMPTS: Record<string, string> = {
  saas: 'You are an expert SaaS copywriter. Generate compelling, conversion-focused landing page content.',
  restaurant: 'You are an expert food and restaurant marketer. Generate mouth-watering, appetizing landing page content.',
  fitness: 'You are an expert fitness and wellness coach. Generate energetic, motivational landing page content.',
  portfolio: 'You are an expert creative director. Generate stunning, portfolio-worthy landing page content.',
  ecommerce: 'You are an expert e-commerce marketer. Generate persuasive, sales-driven landing page content.',
  consultant: 'You are an expert business consultant. Generate professional, trust-building landing page content.',
  nonprofit: 'You are an expert nonprofit fundraiser. Generate emotional, mission-driven landing page content.',
  event: 'You are an expert event promoter. Generate exciting, urgency-driven landing page content.',
  realestate: 'You are an expert real estate agent. Generate luxurious, aspirational landing page content.',
  education: 'You are an expert educational content creator. Generate inspiring, knowledge-driven landing page content.',
  medical: 'You are an expert healthcare marketing specialist. Generate trustworthy, caring landing page content.',
};

function detectIndustry(prompt: string): string {
  const lowerPrompt = prompt.toLowerCase();
  for (const [industry, _] of Object.entries(INDUSTRY_PROMPTS)) {
    if (lowerPrompt.includes(industry)) {
      return industry;
    }
  }
  
  const keywordMap: Record<string, string[]> = {
    'saas': ['software', 'app', 'platform', 'tech', 'startup', 'ai', 'digital'],
    'restaurant': ['food', 'cafe', 'coffee', 'dining', 'eat', 'restaurant', 'bakery', 'bar'],
    'fitness': ['gym', 'fitness', 'workout', 'health', 'sports', 'yoga', 'exercise'],
    'portfolio': ['portfolio', 'designer', 'artist', 'creative', 'photographer', 'agency'],
    'ecommerce': ['shop', 'store', 'ecommerce', 'product', 'fashion', 'retail', 'sell'],
    'consultant': ['consulting', 'business', 'finance', 'coach', 'advisor', 'professional'],
    'nonprofit': ['nonprofit', 'charity', 'ngo', 'cause', 'donation', 'fundraising'],
    'event': ['event', 'conference', 'meetup', 'festival', 'summit', 'wedding'],
    'realestate': ['real estate', 'property', 'housing', 'apartment', 'rent', 'home'],
    'education': ['education', 'school', 'course', 'learning', 'university', 'academy'],
    'medical': ['medical', 'health', 'clinic', 'doctor', 'hospital', 'dental', 'wellness'],
  };
  
  for (const [industry, keywords] of Object.entries(keywordMap)) {
    for (const keyword of keywords) {
      if (lowerPrompt.includes(keyword)) {
        return industry;
      }
    }
  }
  
  return 'saas';
}

function getSystemPrompt(industry: string): string {
  const basePrompt = INDUSTRY_PROMPTS[industry] || INDUSTRY_PROMPTS.saas;
  return `${basePrompt}

Generate a complete landing page structure based on the user's description. Return a JSON object with:
- title: A compelling headline (max 60 chars)
- subtitle: A persuasive subheadline (max 150 chars)
- sections: Array of sections with type, title, content, and items
- suggestedStyles: Primary, secondary, and accent colors as hex codes

Make the content specific, actionable, and conversion-focused. Avoid generic placeholders.`;
}

export async function generatePageContent(options: AIGenerationOptions): Promise<AIGeneratedContent> {
  const { prompt, temperature = 0.7, maxTokens = 2000 } = options;
  const industry = detectIndustry(prompt);
  const systemPrompt = getSystemPrompt(industry);
  const openai = getOpenAIClient();

  if (!openai) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Create a landing page for: ${prompt}` },
      ],
      temperature,
      max_tokens: maxTokens,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content generated');
    }

    const parsed = JSON.parse(content);
    
    return {
      title: parsed.title || 'Welcome',
      subtitle: parsed.subtitle || '',
      sections: parsed.sections || [],
      suggestedStyles: parsed.suggestedStyles || {
        primaryColor: '#6366f1',
        secondaryColor: '#8b5cf6',
        accentColor: '#f472b6',
      },
    };
  } catch (error) {
    console.error('AI generation error:', error);
    throw new Error('Failed to generate content with AI. Please try again.');
  }
}

export async function generatePageCopy(prompt: string): Promise<{ headline: string; subheadline: string; cta: string }> {
  const openai = getOpenAIClient();
  if (!openai) {
    throw new Error('OpenAI API key not configured');
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are an expert copywriter. Generate compelling, short marketing copy for a landing page. Return JSON with headline, subheadline, and cta fields.' },
        { role: 'user', content: `Generate copy for a landing page about: ${prompt}` },
      ],
      temperature: 0.8,
      max_tokens: 500,
      response_format: { type: 'json_object' },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content generated');
    }

    return JSON.parse(content);
  } catch (error) {
    console.error('AI copy generation error:', error);
    throw new Error('Failed to generate copy. Please try again.');
  }
}

export function isAIAvailable(): boolean {
  return !!process.env.OPENAI_API_KEY;
}
