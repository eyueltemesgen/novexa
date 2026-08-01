import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import prisma from '@/lib/prisma'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const paymentGatewaysSetting = await prisma.setting.findUnique({
      where: { key: 'paymentGateways' },
    })
    const defaultCurrencySetting = await prisma.setting.findUnique({
      where: { key: 'defaultCurrency' },
    })

    const paymentGateways = paymentGatewaysSetting ? paymentGatewaysSetting.value : {}
    const defaultCurrency = defaultCurrencySetting ? defaultCurrencySetting.value : 'USD'

    return NextResponse.json({ paymentGateways, defaultCurrency })
  } catch (error) {
    console.error('Settings error:', error)
    return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'SUPER_ADMIN')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { paymentGateways, defaultCurrency } = body

    // Update paymentGateways
    if (paymentGateways) {
      await prisma.setting.upsert({
        where: { key: 'paymentGateways' },
        update: { value: paymentGateways },
        create: { key: 'paymentGateways', value: paymentGateways },
      })
    }

    // Update defaultCurrency
    if (defaultCurrency) {
      await prisma.setting.upsert({
        where: { key: 'defaultCurrency' },
        update: { value: defaultCurrency },
        create: { key: 'defaultCurrency', value: defaultCurrency },
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Update settings error:', error)
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 })
  }
}
