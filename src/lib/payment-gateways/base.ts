export interface PaymentGateway {
  id: string
  name: string
  logo: string
  description: string
  isActive: boolean
  createPayment(amount: number, currency: string, metadata: any): Promise<PaymentResult>
  verifyWebhook(payload: any, signature: string): Promise<boolean>
  handleWebhook(event: any): Promise<WebhookResult>
  refundPayment(paymentId: string, amount?: number): Promise<RefundResult>
}

export interface PaymentResult {
  success: boolean
  transactionId?: string
  clientSecret?: string
  redirectUrl?: string
  error?: string
}

export interface WebhookResult {
  event: string
  paymentId: string
  status: 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED'
  metadata: any
}

export interface RefundResult {
  success: boolean
  refundId?: string
  error?: string
}
