"use client"

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ArrowLeft, Save } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useState, useEffect } from 'react'

export default function EditServicePage() {
  const { id } = useParams()
  const router = useRouter()
  const queryClient = useQueryClient()

  console.log('🔍 Edit page ID from useParams:', id)

  const [form, setForm] = useState({
    name: '',
    platform: 'Instagram',
    description: '',
    pricePerUnit: 0,
    minQuantity: 0,
    maxQuantity: 0,
    isActive: true,
  })

  const { data: service, isLoading, error } = useQuery({
    queryKey: ['admin-service', id],
    queryFn: async () => {
      console.log('📡 Fetching service with ID:', id)
      const res = await fetch(`/api/admin/services/${id}`)
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to fetch service')
      }
      return res.json()
    },
    enabled: !!id,
  })

  useEffect(() => {
    console.log('🔍 service data:', service, 'isLoading:', isLoading, 'error:', error)
  }, [service, isLoading, error])

  useEffect(() => {
    if (service) {
      setForm({
        name: service.name || '',
        platform: service.platform || 'Instagram',
        description: service.description || '',
        pricePerUnit: service.pricePerUnit || 0,
        minQuantity: service.minQuantity || 0,
        maxQuantity: service.maxQuantity || 0,
        isActive: service.isActive ?? true,
      })
    }
  }, [service])

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(`/api/admin/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || 'Failed to update service')
      }
      return res.json()
    },
    onSuccess: () => {
      toast.success('Service updated successfully')
      queryClient.invalidateQueries({ queryKey: ['admin-service', id] })
      queryClient.invalidateQueries({ queryKey: ['admin-services'] })
      router.push('/admin/services')
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to update service')
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    updateMutation.mutate(form)
  }

  if (isLoading) return <div className="flex justify-center items-center h-64">Loading...</div>
  if (!service) return <div className="text-center py-12">Service not found</div>

  const platforms = ['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Facebook', 'Telegram']

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Button variant="ghost" onClick={() => router.back()} className="gap-2">
        <ArrowLeft className="h-4 w-4" /> Back
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Edit Service</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Platform</label>
              <select
                value={form.platform}
                onChange={(e) => setForm({ ...form, platform: e.target.value })}
                className="w-full p-2 border rounded-md bg-background"
              >
                {platforms.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <Input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Price per Unit ($)</label>
              <Input
                type="number"
                step="0.0001"
                value={form.pricePerUnit}
                onChange={(e) => setForm({ ...form, pricePerUnit: parseFloat(e.target.value) })}
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Min Quantity</label>
                <Input
                  type="number"
                  value={form.minQuantity}
                  onChange={(e) => setForm({ ...form, minQuantity: parseInt(e.target.value) })}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Max Quantity</label>
                <Input
                  type="number"
                  value={form.maxQuantity}
                  onChange={(e) => setForm({ ...form, maxQuantity: parseInt(e.target.value) })}
                  required
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
              />
              <label className="text-sm font-medium">Active</label>
            </div>
            <Button type="submit" className="w-full" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
