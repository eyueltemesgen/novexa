"use client"

import { useQuery } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'
import { format } from 'date-fns'
import { useEffect } from 'react'

export default function AdminOrderDetailPage() {
  const { id } = useParams()
  const router = useRouter()

  const { data: order, isLoading } = useQuery({
    queryKey: ['admin-order', id],
    queryFn: async () => {
      const res = await fetch(`/api/admin/orders/${id}`)
      if (!res.ok) throw new Error('Failed to fetch order')
      return res.json()
    },
  })

  // onSuccess removed – useEffect handles side effects
  useEffect(() => {
    if (order) {
      // (optional) any code that used to be in onSuccess
    }
  }, [order])

  if (isLoading) return <div className="flex justify-center items-center h-64">Loading order...</div>
  if (!order) return <div className="text-center py-12">Order not found</div>

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    PROCESSING: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    REFUNDED: 'bg-gray-100 text-gray-800',
    FAILED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Order #{order.id.slice(0, 8)}</CardTitle>
            <span className={`px-3 py-1 rounded-full text-sm ${statusColors[order.status]}`}>
              {order.status}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Service</p>
              <p className="font-medium">{order.service}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Platform</p>
              <p className="font-medium">{order.platform}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Quantity</p>
              <p className="font-medium">{order.quantity}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total</p>
              <p className="font-bold text-primary">${order.price.toFixed(2)}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Target Username</p>
              <p className="font-medium">{order.targetUsername}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">User</p>
              <p className="font-medium">{order.user?.email || 'N/A'}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Ordered At</p>
              <p className="text-sm">{format(new Date(order.createdAt), 'PPPp')}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
