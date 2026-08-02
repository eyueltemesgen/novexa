"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { toast } from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Edit, Trash2, Plus } from 'lucide-react'
import { useEffect } from 'react'

export default function AdminServicesPage() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { data: services, isLoading } = useQuery({
    queryKey: ['admin-services'],
    queryFn: async () => {
      const res = await fetch('/api/admin/services')
      if (!res.ok) throw new Error('Failed to fetch services')
      return res.json()
    },
  })

  // onSuccess removed – useEffect handles data
  useEffect(() => {
    // (optional) any code that used to be in onSuccess
  }, [services])

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/services/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Failed to delete service')
      return res.json()
    },
    onSuccess: () => {
      toast.success('Service deleted')
      queryClient.invalidateQueries({ queryKey: ['admin-services'] })
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to delete')
    },
  })

  if (isLoading) return <div className="flex justify-center items-center h-64">Loading services...</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Services</h1>
        <Button onClick={() => router.push('/admin/services/new')}>
          <Plus className="h-4 w-4 mr-2" /> Add Service
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-4 font-medium">Name</th>
                  <th className="text-left p-4 font-medium">Platform</th>
                  <th className="text-left p-4 font-medium">Price/Unit</th>
                  <th className="text-left p-4 font-medium">Min Qty</th>
                  <th className="text-left p-4 font-medium">Max Qty</th>
                  <th className="text-left p-4 font-medium">Status</th>
                  <th className="text-left p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {services?.map((service: any) => (
                  <tr key={service.id} className="border-t hover:bg-muted/30 transition-colors">
                    <td className="p-4 font-medium">{service.name}</td>
                    <td className="p-4">{service.platform}</td>
                    <td className="p-4">${service.pricePerUnit.toFixed(4)}</td>
                    <td className="p-4">{service.minQuantity}</td>
                    <td className="p-4">{service.maxQuantity}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {service.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(`/admin/services/${service.id}`)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-500 hover:text-red-700"
                          onClick={() => {
                            if (confirm(`Delete service "${service.name}"?`)) {
                              deleteMutation.mutate(service.id)
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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
