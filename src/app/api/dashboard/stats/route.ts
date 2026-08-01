import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get total orders count
    const totalOrders = await prisma.order.count({
      where: { userId: session.user.id }
    })

    // Get total revenue (sum of order prices)
    const revenueResult = await prisma.order.aggregate({
      where: { userId: session.user.id, status: 'COMPLETED' },
      _sum: { price: true }
    })
    const revenue = revenueResult._sum.price || 0

    // Get active users (total registered users)
    const activeUsers = await prisma.user.count()

    // Get conversion rate (mock for now – we can calculate later)
    const conversionRate = 0

    return NextResponse.json({
      totalOrders,
      revenue,
      activeUsers,
      conversionRate
    })
  } catch (error) {
    console.error('Dashboard stats error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
