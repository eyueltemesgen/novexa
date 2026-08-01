"use client"

import { useQuery } from '@tanstack/react-query'
import { useSession } from 'next-auth/react'
import { useParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function OrderDetailPage() {
  const { id } = useParams()
  const { data: session } = useSession()

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', id],
    queryFn: async () => {
      const res = await fetch(`/api/orders/${id}`)
      if (!res.ok) throw new Error('Failed to fetch order')
      return res.json()
    },
    enabled: !!session && !!id
  })

  if (isLoading) {
    return <div className="flex justify-center items-center h-64">Loading order...</div>
  }

  const statusColors = {
    PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    PROCESSING: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    COMPLETED: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    CANCELLED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    FAILED: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    REFUNDED: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto space-y-6"
    >
      <Link href="/orders" className="inline-flex items-center text-sm hover:underline">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Orders
      </Link>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Order #{order?.id?.slice(0, 8)}</CardTitle>
            <span className={`text-sm px-3 py-1 rounded-full ${statusColors[order?.status as keyof typeof statusColors]}`}>
              {order?.status}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Service</p>
              <p className="font-medium">{order?.service}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Platform</p>
              <p className="font-medium">{order?.platform}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quantity</p>
              <p className="font-medium">{order?.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="font-bold text-lg text-primary">${order?.price?.toFixed(2)}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Target</p>
              <p className="font-medium">{order?.targetUsername}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Ordered</p>
              <p className="text-sm">{new Date(order?.createdAt).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
