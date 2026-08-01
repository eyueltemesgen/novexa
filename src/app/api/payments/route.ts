import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import prisma from "@/lib/prisma"
import { paymentManager } from "@/lib/payment-gateways/manager"

// Map frontend method names to Prisma enum
const methodMap: Record<string, any> = {
  stripe: 'STRIPE',
  paypal: 'PAYPAL',
  apple_pay: 'APPLE_PAY',
  google_pay: 'GOOGLE_PAY',
  telebirr: 'TELEBIRR',
  chapa: 'CHAPA',
  cbe_birr: 'CBE_BIRR',
  amole: 'AMOLE',
  hellocash: 'HELLOCASH',
  mpesa: 'MPESA',
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { orderId, method } = body

    const order = await prisma.order.findUnique({
      where: { id: orderId, userId: session.user.id },
    })

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 })
    }

    const gateway = paymentManager.getGateway(method)
    if (!gateway) {
      return NextResponse.json({ error: "Payment method not supported" }, { status: 400 })
    }

    const payment = await prisma.payment.create({
      data: {
        userId: session.user.id,
        orderId: order.id,
        amount: order.price,
        currency: order.currency,
        method: methodMap[method], // <-- now uppercase
        status: "PENDING",
      },
    })

    const result = await gateway.createPayment(order.price, order.currency, {
      orderId: order.id,
      userId: session.user.id,
      paymentId: payment.id,
    })

    if (!result.success) {
      await prisma.payment.update({
        where: { id: payment.id },
        data: { status: "FAILED" },
      })
      return NextResponse.json({ error: result.error }, { status: 400 })
    }

    await prisma.payment.update({
      where: { id: payment.id },
      data: {
        transactionId: result.transactionId,
        metadata: { gatewayResult: result },
      },
    })

    return NextResponse.json({
      success: true,
      clientSecret: result.clientSecret,
      transactionId: result.transactionId,
    })
  } catch (error: any) {
    console.error("Payment creation error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to create payment" },
      { status: 500 }
    )
  }
}