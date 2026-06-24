import { NextResponse } from 'next/server';

// @ts-ignore
let stripe: any = null;

function getStripe() {
  if (!stripe) {
    // @ts-ignore
    const Stripe = require('stripe');
    stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2026-05-27.dahlia',
    });
  }
  return stripe;
}

export async function POST(request: Request) {
  try {
    const { email, productId = 'playbook' } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const stripeInstance = getStripe();

    // Create Stripe checkout session
    const session = await stripeInstance.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'The AI Landing Page Playbook',
              description: 'Complete guide + 50+ prompts + templates',
              images: ['https://pageforge-ai-two.vercel.app/og-playbook.png'],
            },
            unit_amount: 2900, // $29.00 in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      customer_email: email,
      success_url: `${request.headers.get('origin')}/playbook/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/playbook?canceled=true`,
      metadata: {
        product: 'playbook',
        email: email,
      },
    });

    return NextResponse.json({
      success: true,
      checkoutUrl: session.url,
      sessionId: session.id,
    });

  } catch (error) {
    console.error('Playbook checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
