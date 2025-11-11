import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createUserTemplate } from '@/lib/auth';
import { getTemplateById } from '@/lib/templates';
import { getDefaultWeddingDetails } from '@/lib/sessionsDB';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-10-29.clover',
});

export async function POST(req: NextRequest) {
  try {
    const userId = req.headers.get('x-user-id');
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { paymentIntentId } = await req.json();

    if (!paymentIntentId) {
      return NextResponse.json(
        { error: 'Payment Intent ID is required' },
        { status: 400 }
      );
    }

    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    
    if (paymentIntent.status !== 'succeeded') {
      return NextResponse.json(
        { error: 'Payment not completed' },
        { status: 400 }
      );
    }

    if (paymentIntent.metadata.userId !== userId) {
      return NextResponse.json(
        { error: 'Unauthorized payment' },
        { status: 403 }
      );
    }

    const templateId = paymentIntent.metadata.templateId;
    const template = getTemplateById(templateId);
    
    if (!template) {
      return NextResponse.json(
        { error: 'Template not found' },
        { status: 404 }
      );
    }

    const defaultWeddingDetails = getDefaultWeddingDetails();
    const userTemplate = await createUserTemplate(
      userId,
      templateId,
      template.name,
      paymentIntentId,
      paymentIntent.amount,
      defaultWeddingDetails
    );

    if (!userTemplate) {
      return NextResponse.json(
        { error: 'Failed to create user template' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      templateId: userTemplate._id.toString(),
      editUrl: `/edit/${userTemplate._id}`,
      message: 'Purchase completed successfully!',
    });

  } catch (error) {
    console.error('Payment success handler error:', error);
    return NextResponse.json(
      { error: 'Failed to process payment completion' },
      { status: 500 }
    );
  }
}