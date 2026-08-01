'use client'

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/Card'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { format } from 'date-fns'

export default function AdminOrdersPage() {
  const router = useRouter()
  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => {
      const res = await fetch('/api/admin/orders')
      if (!res.ok) throw new Error('Failed to fetch orders')
      return res.json()
    },
  })

  if (isLoading) return <div>Loading orders...</div>

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    PROCESSING: 'bg-blue-100 text-blue-800',
    COMPLETED: 'bg-green-100 text-green-800',
    CANCELLED: 'bg-red-100 text-red-800',
    REFUNDED: 'bg-gray-100 text-gray-800',
    FAILED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">All Orders</h1>
        <Button onClick={() => router.push('/admin/orders/create')}>Create Order</Button>
      </div>

      <div className="space-y-4">
        {orders?.map((order: any) => (
          <Card
            key={order.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => router.push(`/admin/orders/${order.id}`)}
          >
            <CardContent className="p-6">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <p className="font-semibold">{order.service}</p>
                  <p className="text-sm text-muted-foreground">
                    {order.platform} • {order.quantity} units
                  </p>
                  <p className="text-sm text-muted-foreground">User: {order.user?.email || 'N/A'}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">${order.price.toFixed(2)}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1">
                    {format(new Date(order.createdAt), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
