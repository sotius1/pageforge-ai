import { NextRequest, NextResponse } from 'next/server';
import { getEmailTemplateById } from '@/lib/emails';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { templateId, to, data } = body;
    
    const template = getEmailTemplateById(templateId);
    if (!template) {
      return NextResponse.json(
        { error: 'Email template not found' },
        { status: 404 }
      );
    }
    
    // In production, you would use an email service like Resend, SendGrid, or AWS SES
    // For now, we'll log the email and return success
    console.log('Email would be sent:', {
      to,
      subject: template.subject,
      template: templateId
    });
    
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return NextResponse.json({
      success: true,
      message: 'Email sent successfully',
      preview: {
        subject: template.subject,
        to
      }
    });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}

export async function GET() {
  const templates = [
    { id: 'welcome', name: 'Welcome Email', subject: 'Welcome to PageForge AI' },
    { id: 'page-generated', name: 'Page Generated', subject: 'Your landing page is ready!' },
    { id: 'upgrade', name: 'Upgrade to Pro', subject: 'Unlock unlimited pages' }
  ];
  
  return NextResponse.json({ templates });
}
