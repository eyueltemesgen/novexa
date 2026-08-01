"use client"

import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/Card'
import { format } from 'date-fns'
import { useRouter } from 'next/navigation'
import { ExternalLink } from 'lucide-react'

export default function AdminPaymentsPage() {
  const router = useRouter()

  const { data: payments, isLoading } = useQuery({
    queryKey: ['admin-payments'],
    queryFn: async () => {
      const res = await fetch('/api/admin/payments')
      if (!res.ok) throw new Error('Failed to fetch payments')
      return res.json()
    },
  })

  if (isLoading) return <div className="flex justify-center items-center h-64">Loading payments...</div>

  const statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-800',
    COMPLETED: 'bg-green-100 text-green-800',
    FAILED: 'bg-red-100 text-red-800',
    REFUNDED: 'bg-gray-100 text-gray-800',
    CANCELLED: 'bg-red-100 text-red-800',
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Payments</h1>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">ID</th>
                  <th className="text-left p-4 font-medium">Amount</th>
                  <th className="text-left p-4 font-medium">Method</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">User</th>
                  <th className="text-left p-4 font-medium">Order</th>
                  <th className="text-left p-4 font-medium">Date</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payments?.map((payment: any) => (
                  <tr key={payment.id} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-mono text-xs">{payment.id.slice(0, 8)}</td>
                    <td className="p-4 font-medium">${payment.amount.toFixed(2)} {payment.currency}</td>
                    <td className="p-4">{payment.method}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${statusColors[payment.status]}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td className="p-4">{payment.user?.email || 'N/A'}</td>
                    <td className="p-4">
                      {payment.orderId ? (
                        <button
                          onClick={() => router.push(`/admin/orders/${payment.orderId}`)}
                          className="text-primary hover:underline flex items-center gap-1"
                        >
                          View <ExternalLink className="h-3 w-3" />
                        </button>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="p-4">{format(new Date(payment.createdAt), 'MMM d, yyyy')}</td>
                    <td className="p-4">
                      {payment.status === 'COMPLETED' && (
                        <button
                          onClick={() => {
                            alert('Refund functionality coming soon!')
                          }}
                          className="text-red-500 hover:underline text-sm"
                        >
                          Refund
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
