import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createEditSessionWithPayment, addActivityLog } from '@/lib/sessionsDB';
import { getClientIP } from '@/lib/logging';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { paymentIntentId, templateId, customerEmail, customerName } = body;

    if (!paymentIntentId || !templateId) {
      return NextResponse.json(
        { error: 'Payment Intent ID and Template ID are required' },
        { status: 400 }
      );
    }

    // Verify payment with Stripe
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== 'succeeded') {
      return NextResponse.json(
        { 
          error: 'Payment not completed',
          status: paymentIntent.status 
        },
        { status: 400 }
      );
    }

    // Create session with payment information
    const session = await createEditSessionWithPayment(
      templateId,
      {
        id: `txn-${Date.now()}`,
        paymentIntentId: paymentIntent.id,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        status: 'succeeded',
        createdAt: new Date(paymentIntent.created * 1000).toISOString(),
        completedAt: new Date().toISOString(),
        customerEmail,
        customerName,
      }
    );

    // Log payment completion
    const clientIP = getClientIP(request);
    await addActivityLog(
      session.sessionId,
      'payment_completed',
      {
        paymentIntentId,
        amount: paymentIntent.amount,
        currency: paymentIntent.currency,
        customerEmail,
        customerName,
      },
      clientIP
    );

    return NextResponse.json({
      success: true,
      sessionId: session.sessionId,
      editUrl: `/edit/${session.sessionId}`,
    });
  } catch (error: any) {
    console.error('Payment verification error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to verify payment' },
      { status: 500 }
    );
  }
}
