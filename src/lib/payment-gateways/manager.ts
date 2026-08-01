import { PaymentGateway } from "./base"
import { StripeGateway } from "./stripe"

class PaymentGatewayManager {
  private gateways: Map<string, PaymentGateway> = new Map()

  constructor() {
    this.register(new StripeGateway())
  }

  register(gateway: PaymentGateway) {
    this.gateways.set(gateway.id, gateway)
  }

  getGateway(id: string): PaymentGateway | undefined {
    return this.gateways.get(id)
  }

  getActiveGateways(): PaymentGateway[] {
    return Array.from(this.gateways.values()).filter(g => g.isActive)
  }
}

export const paymentManager = new PaymentGatewayManager()
