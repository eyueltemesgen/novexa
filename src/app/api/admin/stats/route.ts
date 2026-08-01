import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const totalOrders = await prisma.order.count()
    const totalUsers = await prisma.user.count()
    const revenueResult = await prisma.order.aggregate({
      where: { status: 'COMPLETED' },
      _sum: { price: true },
    })
    const revenue = revenueResult._sum.price || 0

    const conversionRate = totalUsers > 0 ? Math.round((totalOrders / totalUsers) * 100) : 0

    return NextResponse.json({
      totalOrders,
      totalUsers,
      revenue,
      conversionRate,
    })
  } catch (error) {
    console.error('Admin stats error:', error)
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 })
  }
}
