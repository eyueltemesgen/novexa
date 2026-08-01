import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import prisma from '@/lib/prisma'
import { getServiceById } from '@/lib/services'

// Map frontend platform names to Prisma enums
const platformMap: Record<string, any> = {
  Instagram: 'INSTAGRAM',
  TikTok: 'TIKTOK',
  YouTube: 'YOUTUBE',
  Twitter: 'TWITTER',
  Facebook: 'FACEBOOK',
  Telegram: 'TELEGRAM',
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const orders = await prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      include: { payment: true }
    })

    return NextResponse.json(orders)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { platform, service, quantity, targetUsername, price, currency } = body

    const serviceData = getServiceById(service)
    if (!serviceData) {
      return NextResponse.json({ error: 'Invalid service' }, { status: 400 })
    }

    if (quantity < serviceData.minQuantity || quantity > serviceData.maxQuantity) {
      return NextResponse.json(
        { error: `Quantity must be between ${serviceData.minQuantity} and ${serviceData.maxQuantity}` },
        { status: 400 }
      )
    }

    const order = await prisma.order.create({
      data: {
        userId: session.user.id,
        platform: platformMap[platform], // now uses enum
        service: serviceData.name,
        quantity,
        targetUsername,
        price,
        currency: currency || 'USD',
        status: 'PENDING',
      }
    })

    return NextResponse.json(order, { status: 201 })
  } catch (error: any) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create order' },
      { status: 500 }
    )
  }
}