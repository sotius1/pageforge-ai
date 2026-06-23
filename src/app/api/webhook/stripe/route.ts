import { NextResponse } from "next/server";
import Stripe from "stripe";
import { headers } from "next/headers";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-05-27.dahlia",
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "whsec_placeholder";

export async function POST(request: Request) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (error) {
    console.error("Webhook signature verification failed:", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const session = event.data.object as Stripe.Checkout.Session;

  switch (event.type) {
    case "checkout.session.completed":
      // Payment successful - handle subscription activation
      const customerId = session.customer as string;
      const subscriptionId = session.subscription as string;
      
      // In a real app, you would:
      // 1. Look up the user by customer_id
      // 2. Update their subscription status in your database
      // 3. Grant them access to Pro features
      
      console.log(`Payment successful for customer: ${customerId}, subscription: ${subscriptionId}`);
      break;

    case "customer.subscription.updated":
      // Handle subscription updates (upgrades, downgrades, cancellations)
      const subscription = event.data.object as Stripe.Subscription;
      console.log(`Subscription updated: ${subscription.id}, status: ${subscription.status}`);
      break;

    case "customer.subscription.deleted":
      // Handle subscription cancellation
      const canceledSubscription = event.data.object as Stripe.Subscription;
      console.log(`Subscription canceled: ${canceledSubscription.id}`);
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
