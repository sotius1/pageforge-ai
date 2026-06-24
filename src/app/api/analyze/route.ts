import { NextRequest, NextResponse } from 'next/server';

interface AnalysisResult {
  score: number;
  seo: {
    title: boolean;
    metaDescription: boolean;
    headings: boolean;
    images: boolean;
    links: boolean;
    mobile: boolean;
    speed: number;
  };
  conversion: {
    cta: boolean;
    aboveFold: boolean;
    socialProof: boolean;
    trustSignals: boolean;
    urgency: boolean;
    clarity: number;
  };
  suggestions: string[];
}

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'Please provide a valid URL' },
        { status: 400 }
      );
    }

    // Validate URL format
    let targetUrl: URL;
    try {
      targetUrl = new URL(url);
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Simulate analysis (in production, you'd use a real scraper/analyzer)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate mock analysis based on URL
    const domain = targetUrl.hostname;
    const isHTTPS = targetUrl.protocol === 'https:';
    const hasWWW = domain.startsWith('www.');
    
    // Simulate analysis results
    const result: AnalysisResult = {
      score: Math.floor(Math.random() * 30) + 55, // 55-85
      seo: {
        title: Math.random() > 0.3,
        metaDescription: Math.random() > 0.4,
        headings: Math.random() > 0.2,
        images: Math.random() > 0.3,
        links: Math.random() > 0.2,
        mobile: Math.random() > 0.3,
        speed: Math.floor(Math.random() * 2000) + 500, // 500-2500ms
      },
      conversion: {
        cta: Math.random() > 0.4,
        aboveFold: Math.random() > 0.3,
        socialProof: Math.random() > 0.5,
        trustSignals: Math.random() > 0.4,
        urgency: Math.random() > 0.6,
        clarity: Math.floor(Math.random() * 5) + 5, // 5-10
      },
      suggestions: [
        !isHTTPS ? 'Switch to HTTPS to improve security and SEO rankings' : null,
        !hasWWW ? 'Consider using www prefix for better brand consistency' : null,
        Math.random() > 0.5 ? 'Add more social proof elements like testimonials or client logos' : null,
        Math.random() > 0.5 ? 'Improve your call-to-action visibility and placement' : null,
        Math.random() > 0.5 ? 'Add trust signals like security badges or certifications' : null,
        Math.random() > 0.5 ? 'Create a sense of urgency with limited-time offers' : null,
        Math.random() > 0.5 ? 'Optimize your page load speed for better conversion rates' : null,
        Math.random() > 0.5 ? 'Use more descriptive heading tags for better SEO' : null,
      ].filter((s): s is string => s !== null),
    };

    return NextResponse.json({ result });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze page. Please try again.' },
      { status: 500 }
    );
  }
}
