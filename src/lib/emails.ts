export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  html: string;
  text: string;
}

export const emailTemplates: EmailTemplate[] = [
  {
    id: 'welcome',
    name: 'Welcome Email',
    subject: 'Welcome to PageForge AI - Your Landing Page Journey Starts Here',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Welcome to PageForge AI</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Inter', sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0f172a;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; background: linear-gradient(135deg, #1e293b, #0f172a); border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                <tr>
                  <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 40px; text-align: center;">
                    <h1 style="color: white; font-size: 28px; margin: 0; font-weight: 700;">PageForge AI</h1>
                    <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">AI-Powered Landing Pages</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 40px;">
                    <h2 style="color: white; font-size: 24px; margin: 0 0 16px;">Welcome aboard! 🚀</h2>
                    <p style="color: #cbd5e1; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">
                      Thank you for signing up for PageForge AI. We're excited to help you create stunning landing pages that convert visitors into customers.
                    </p>
                    <p style="color: #cbd5e1; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">
                      With PageForge AI, you can generate complete, professional landing pages in seconds using just a text description. No design skills required.
                    </p>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 32px 0;">
                      <tr>
                        <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 12px;">
                          <a href="#" style="display: inline-block; padding: 14px 32px; color: white; text-decoration: none; font-weight: 600; font-size: 16px;">Create Your First Page</a>
                        </td>
                      </tr>
                    </table>
                    <h3 style="color: white; font-size: 18px; margin: 32px 0 16px;">Quick Start Guide</h3>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding: 16px; background: rgba(99, 102, 241, 0.1); border-radius: 12px; margin-bottom: 12px;">
                          <p style="color: #818cf8; font-weight: 600; margin: 0 0 4px;">1. Describe your page</p>
                          <p style="color: #94a3b8; margin: 0; font-size: 14px;">Tell our AI what kind of landing page you need</p>
                        </td>
                      </tr>
                      <tr><td style="height: 12px;"></td></tr>
                      <tr>
                        <td style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 12px;">
                          <p style="color: #a78bfa; font-weight: 600; margin: 0 0 4px;">2. Generate & Customize</p>
                          <p style="color: #94a3b8; margin: 0; font-size: 14px;">Review the generated page and make adjustments</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 24px 40px; border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
                    <p style="color: #64748b; font-size: 12px; margin: 0;">© 2026 PageForge AI. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `,
    text: `Welcome to PageForge AI!

Thank you for signing up. We're excited to help you create stunning landing pages.

With PageForge AI, you can generate complete landing pages in seconds using just a text description.

Get started: [Create Your First Page]

Quick Tips:
1. Describe your page - Tell our AI what you need
2. Generate & Customize - Review and adjust
3. Export & Deploy - Download as HTML, React, or Next.js

Need help? Reply to this email or visit our help center.

© 2026 PageForge AI`
  },
  {
    id: 'page-generated',
    name: 'Page Generated Notification',
    subject: 'Your landing page is ready!',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Page is Ready</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Inter', sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0f172a;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; background: linear-gradient(135deg, #1e293b, #0f172a); border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                <tr>
                  <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 40px; text-align: center;">
                    <h1 style="color: white; font-size: 28px; margin: 0; font-weight: 700;">🎉 Page Generated!</h1>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 40px;">
                    <p style="color: #cbd5e1; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">
                      Your landing page has been generated successfully. You can now preview, customize, and export it.
                    </p>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 24px 0;">
                      <tr>
                        <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 12px;">
                          <a href="#" style="display: inline-block; padding: 14px 32px; color: white; text-decoration: none; font-weight: 600; font-size: 16px;">View Your Page</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 24px 40px; border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
                    <p style="color: #64748b; font-size: 12px; margin: 0;">© 2026 PageForge AI. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `,
    text: `Your landing page is ready!

Your landing page has been generated successfully. You can now preview, customize, and export it.

View your page: [Link]

© 2026 PageForge AI`
  },
  {
    id: 'upgrade',
    name: 'Upgrade to Pro',
    subject: 'Unlock unlimited pages with PageForge AI Pro',
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Upgrade to Pro</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #0f172a; font-family: 'Inter', sans-serif;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #0f172a;">
          <tr>
            <td align="center" style="padding: 40px 20px;">
              <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width: 600px; background: linear-gradient(135deg, #1e293b, #0f172a); border-radius: 20px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                <tr>
                  <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); padding: 40px; text-align: center;">
                    <h1 style="color: white; font-size: 28px; margin: 0; font-weight: 700;">Upgrade to Pro ⭐</h1>
                    <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Unlock unlimited possibilities</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 40px;">
                    <h2 style="color: white; font-size: 24px; margin: 0 0 16px;">You've reached your free tier limit</h2>
                    <p style="color: #cbd5e1; font-size: 16px; line-height: 1.6; margin: 0 0 24px;">
                      Upgrade to Pro to unlock unlimited page generation, all premium templates, and remove PageForge branding.
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin: 24px 0;">
                      <tr>
                        <td style="padding: 16px; background: rgba(99, 102, 241, 0.1); border-radius: 12px; margin-bottom: 8px;">
                          <p style="color: #818cf8; font-weight: 600; margin: 0 0 4px;">✓ Unlimited Pages</p>
                          <p style="color: #94a3b8; margin: 0; font-size: 14px;">Generate as many pages as you need</p>
                        </td>
                      </tr>
                      <tr><td style="height: 8px;"></td></tr>
                      <tr>
                        <td style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 12px; margin-bottom: 8px;">
                          <p style="color: #a78bfa; font-weight: 600; margin: 0 0 4px;">✓ All Templates</p>
                          <p style="color: #94a3b8; margin: 0; font-size: 14px;">Access to all 10+ premium templates</p>
                        </td>
                      </tr>
                      <tr><td style="height: 8px;"></td></tr>
                      <tr>
                        <td style="padding: 16px; background: rgba(244, 114, 182, 0.1); border-radius: 12px;">
                          <p style="color: #f472b6; font-weight: 600; margin: 0 0 4px;">✓ No Branding</p>
                          <p style="color: #94a3b8; margin: 0; font-size: 14px;">Remove PageForge watermark from all pages</p>
                        </td>
                      </tr>
                    </table>
                    <table role="presentation" cellspacing="0" cellpadding="0" style="margin: 32px 0;">
                      <tr>
                        <td style="background: linear-gradient(135deg, #6366f1, #8b5cf6); border-radius: 12px;">
                          <a href="#" style="display: inline-block; padding: 14px 32px; color: white; text-decoration: none; font-weight: 600; font-size: 16px;">Upgrade Now - $19/mo</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 24px 40px; border-top: 1px solid rgba(255,255,255,0.05); text-align: center;">
                    <p style="color: #64748b; font-size: 12px; margin: 0;">© 2026 PageForge AI. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `,
    text: `Upgrade to PageForge AI Pro

You've reached your free tier limit. Upgrade to Pro to unlock unlimited page generation.

Pro Benefits:
- Unlimited Pages
- All Templates (10+)
- No Branding
- All Export Formats
- Priority Support

Upgrade Now: $19/month

© 2026 PageForge AI`
  }
];

export function getEmailTemplateById(id: string): EmailTemplate | undefined {
  return emailTemplates.find(t => t.id === id);
}
