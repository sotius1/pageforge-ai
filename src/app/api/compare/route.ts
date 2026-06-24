import { NextRequest, NextResponse } from 'next/server';

interface CompetitorAnalysis {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export async function POST(request: NextRequest) {
  try {
    const { url1, url2 } = await request.json();

    if (!url1 || !url2 || typeof url1 !== 'string' || typeof url2 !== 'string') {
      return NextResponse.json(
        { error: 'Please provide two valid URLs' },
        { status: 400 }
      );
    }

    // Validate URL formats
    let targetUrl1: URL;
    let targetUrl2: URL;
    try {
      targetUrl1 = new URL(url1);
      targetUrl2 = new URL(url2);
    } catch {
      return NextResponse.json(
        { error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Simulate analysis (in production, you'd use a real scraper/analyzer)
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate mock analysis based on URLs
    const domain1 = targetUrl1.hostname;
    const domain2 = targetUrl2.hostname;

    const competitor1: CompetitorAnalysis = {
      score: Math.floor(Math.random() * 30) + 55,
      strengths: [
        Math.random() > 0.5 ? 'Clear value proposition' : null,
        Math.random() > 0.5 ? 'Strong visual hierarchy' : null,
        Math.random() > 0.5 ? 'Mobile responsive design' : null,
        Math.random() > 0.5 ? 'Fast load times' : null,
        Math.random() > 0.5 ? 'Multiple CTAs' : null,
      ].filter((s): s is string => s !== null),
      weaknesses: [
        Math.random() > 0.5 ? 'Missing social proof' : null,
        Math.random() > 0.5 ? 'Weak headline' : null,
        Math.random() > 0.5 ? 'Poor mobile experience' : null,
        Math.random() > 0.5 ? 'No urgency elements' : null,
        Math.random() > 0.5 ? 'Low contrast text' : null,
      ].filter((w): w is string => w !== null),
      suggestions: [
        Math.random() > 0.5 ? 'Add customer testimonials' : null,
        Math.random() > 0.5 ? 'Improve headline clarity' : null,
        Math.random() > 0.5 ? 'Add trust badges' : null,
        Math.random() > 0.5 ? 'Create urgency with limited offers' : null,
        Math.random() > 0.5 ? 'Optimize above-the-fold content' : null,
      ].filter((s): s is string => s !== null),
    };

    const competitor2: CompetitorAnalysis = {
      score: Math.floor(Math.random() * 30) + 55,
      strengths: [
        Math.random() > 0.5 ? 'Strong brand presence' : null,
        Math.random() > 0.5 ? 'Effective use of whitespace' : null,
        Math.random() > 0.5 ? 'Clear navigation' : null,
        Math.random() > 0.5 ? 'Good SEO foundation' : null,
        Math.random() > 0.5 ? 'Video content' : null,
      ].filter((s): s is string => s !== null),
      weaknesses: [
        Math.random() > 0.5 ? 'Slow page speed' : null,
        Math.random() > 0.5 ? 'Too much text' : null,
        Math.random() > 0.5 ? 'Weak CTA placement' : null,
        Math.random() > 0.5 ? 'Poor color contrast' : null,
        Math.random() > 0.5 ? 'Missing meta tags' : null,
      ].filter((w): w is string => w !== null),
      suggestions: [
        Math.random() > 0.5 ? 'Compress images' : null,
        Math.random() > 0.5 ? 'Use bullet points' : null,
        Math.random() > 0.5 ? 'Move CTAs above fold' : null,
        Math.random() > 0.5 ? 'Improve color accessibility' : null,
        Math.random() > 0.5 ? 'Add schema markup' : null,
      ].filter((s): s is string => s !== null),
    };

    return NextResponse.json({ result: { competitor1, competitor2 } });
  } catch (error) {
    console.error('Comparison error:', error);
    return NextResponse.json(
      { error: 'Failed to compare pages. Please try again.' },
      { status: 500 }
    );
  }
}
