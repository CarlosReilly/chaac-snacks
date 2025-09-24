import Stripe from 'stripe';
import { MercadoPagoConfig, Preference } from 'mercadopago';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../.env") });

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2025-08-27.basil',
});

// Initialize MercadoPago
const mercadopago = new MercadoPagoConfig({
  accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN || '',
  options: { timeout: 5000 }
});

export interface PaymentIntent {
  id: string;
  clientSecret: string;
  amount: number;
  currency: string;
}

export interface PaymentPreference {
  id: string;
  initPoint: string;
  sandboxInitPoint: string;
}

export class PaymentService {
  // Create a Stripe payment intent
  async createStripePaymentIntent(amount: number, currency: string = 'mxn', metadata?: any): Promise<PaymentIntent> {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: amount * 100, // Stripe expects amount in cents
        currency: currency,
        metadata: metadata || {}
      });

      return {
        id: paymentIntent.id,
        clientSecret: paymentIntent.client_secret || '',
        amount: paymentIntent.amount / 100,
        currency: paymentIntent.currency
      };
    } catch (error) {
      console.error('Error creating Stripe payment intent:', error);
      throw new Error('Failed to create Stripe payment intent');
    }
  }

  // Create a MercadoPago payment preference
  async createMercadoPagoPreference(items: any[], payer?: any, backUrls?: any): Promise<PaymentPreference> {
    try {
      const preference = new Preference(mercadopago);
      
      const result = await preference.create({
        body: {
          items: items,
          payer: payer,
          back_urls: backUrls || {
            success: 'http://localhost:5000/payment/success',
            failure: 'http://localhost:5000/payment/failure',
            pending: 'http://localhost:5000/payment/pending'
          },
          auto_return: 'approved'
        }
      });

      return {
        id: result.id || '',
        initPoint: result.init_point || '',
        sandboxInitPoint: result.sandbox_init_point || ''
      };
    } catch (error) {
      console.error('Error creating MercadoPago preference:', error);
      throw new Error('Failed to create MercadoPago preference');
    }
  }

  // Process Stripe webhook events
  async handleStripeWebhook(payload: any, signature: string): Promise<void> {
    try {
      const event = stripe.webhooks.constructEvent(
        payload,
        signature,
        process.env.STRIPE_WEBHOOK_SECRET || ''
      );

      // Handle the event
      switch (event.type) {
        case 'payment_intent.succeeded':
          const paymentIntent = event.data.object;
          console.log('PaymentIntent was successful!', paymentIntent);
          // Then define and call a method to handle the successful payment intent.
          // handleSuccessfulPaymentIntent(paymentIntent);
          break;
        case 'payment_intent.payment_failed':
          const paymentFailed = event.data.object;
          console.log('PaymentIntent failed!', paymentFailed);
          // Then define and call a method to handle the failed payment intent.
          // handleFailedPaymentIntent(paymentFailed);
          break;
        default:
          console.log(`Unhandled event type ${event.type}`);
      }
    } catch (error) {
      console.error('Error handling Stripe webhook:', error);
      throw new Error('Webhook error');
    }
  }

  // Process MercadoPago webhook notifications
  async handleMercadoPagoWebhook(payload: any): Promise<void> {
    try {
      // Handle MercadoPago notification
      console.log('MercadoPago notification received:', payload);
      
      // Process the notification based on the action
      if (payload.action === 'payment.created') {
        // Handle payment creation
        console.log('Payment created:', payload);
      } else if (payload.action === 'payment.updated') {
        // Handle payment update
        console.log('Payment updated:', payload);
      }
    } catch (error) {
      console.error('Error handling MercadoPago webhook:', error);
      throw new Error('Webhook error');
    }
  }
}

export const paymentService = new PaymentService();