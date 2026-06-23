import { NextRequest, NextResponse } from 'next/server';
import { generatePage, saveGeneratedPage } from '@/lib/generator';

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
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 1200));
    
    const page = generatePage(prompt.trim(), templateId);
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
        createdAt: page.createdAt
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
