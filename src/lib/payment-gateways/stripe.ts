import Stripe from "stripe"
import { PaymentGateway, PaymentResult, WebhookResult, RefundResult } from "./base"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
})

export class StripeGateway implements PaymentGateway {
  id = "stripe"
  name = "Stripe"
  logo = "/images/stripe.svg"
  description = "Credit / Debit Card"
  isActive = true

  async createPayment(amount: number, currency: string, metadata: any): Promise<PaymentResult> {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100),
        currency: currency.toLowerCase(),
        metadata,
        automatic_payment_methods: { enabled: true },
      })
      return {
        success: true,
        transactionId: paymentIntent.id,
        clientSecret: paymentIntent.client_secret!,
      }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  async verifyWebhook(payload: any, signature: string): Promise<boolean> {
    try {
      stripe.webhooks.constructEvent(payload, signature, process.env.STRIPE_WEBHOOK_SECRET!)
      return true
    } catch {
      return false
    }
  }

  async handleWebhook(event: any): Promise<WebhookResult> {
    const paymentIntent = event.data.object
    let status: "COMPLETED" | "FAILED" | "REFUNDED" | "CANCELLED" = "FAILED"
    if (event.type === "payment_intent.succeeded") status = "COMPLETED"
    else if (event.type === "payment_intent.payment_failed") status = "FAILED"
    else if (event.type === "payment_intent.refunded") status = "REFUNDED"
    else if (event.type === "payment_intent.canceled") status = "CANCELLED"

    return {
      event: event.type,
      paymentId: paymentIntent.id,
      status,
      metadata: paymentIntent.metadata,
    }
  }

  async refundPayment(paymentId: string, amount?: number): Promise<RefundResult> {
    try {
      const refund = await stripe.refunds.create({
        payment_intent: paymentId,
        amount: amount ? Math.round(amount * 100) : undefined,
      })
      return { success: true, refundId: refund.id }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }
}
