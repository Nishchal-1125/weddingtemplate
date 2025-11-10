import { NextRequest, NextResponse } from 'next/server';
import { createEditSessionWithPayment, addActivityLog } from '@/lib/sessionsDB';
import { getClientIP } from '@/lib/logging';
import { PaymentTransaction } from '@/types';

// This endpoint is for TESTING ONLY - bypasses payment
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { templateId } = body;

    if (!templateId) {
      return NextResponse.json(
        { error: 'Template ID is required' },
        { status: 400 }
      );
    }

    // Create a mock payment transaction for testing
    const mockPaymentTransaction: PaymentTransaction = {
      id: `test-txn-${Date.now()}`,
      paymentIntentId: `test-pi-${Date.now()}`,
      amount: 0, // Free for testing
      currency: 'usd',
      status: 'succeeded',
      createdAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      customerEmail: 'test@example.com',
      customerName: 'Test User',
    };

    // Create session with mock payment for testing 
    const session = await createEditSessionWithPayment(templateId, mockPaymentTransaction);

    // Log test session creation
    const clientIP = getClientIP(request);
    await addActivityLog(
      session.sessionId,
      'session_created',
      {
        templateId,
        testMode: true,
        note: 'Session created in test mode - Payment bypassed',
      },
      clientIP
    );

    return NextResponse.json({
      success: true,
      sessionId: session.sessionId,
      editUrl: `/edit/${session.sessionId}`,
      testMode: true,
    });
  } catch (error: any) {
    console.error('Test session creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create test session' },
      { status: 500 }
    );
  }
}
