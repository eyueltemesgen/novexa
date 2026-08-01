"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { services, getServicesByPlatform, calculatePrice, getServiceById } from '@/lib/services'
import { toast } from 'react-hot-toast'
import { motion } from 'framer-motion'

const platforms = ['Instagram', 'TikTok', 'YouTube', 'Twitter', 'Facebook', 'Telegram']

export default function NewOrderPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [selectedPlatform, setSelectedPlatform] = useState('Instagram')
  const [selectedService, setSelectedService] = useState('')
  const [quantity, setQuantity] = useState(100)
  const [targetUsername, setTargetUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const availableServices = getServicesByPlatform(selectedPlatform)
  const service = getServiceById(selectedService)
  const price = service ? calculatePrice(selectedService, quantity) : 0

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!session) {
      toast.error('Please sign in first')
      return
    }

    if (!selectedService || !targetUsername) {
      toast.error('Please fill in all fields')
      return
    }

    setIsLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: selectedPlatform,
          service: selectedService,
          quantity,
          targetUsername,
          price,
          currency: 'USD'
        })
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message || 'Failed to create order')
      }

      const order = await res.json()
      toast.success('Order created successfully!')
      router.push(`/checkout?orderId=${order.id}`)
    } catch (error: any) {
      toast.error(error.message || 'Something went wrong')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold">New Order</h1>
      <p className="text-muted-foreground">Select a service and enter your details</p>

      <Card>
        <CardHeader>
          <CardTitle>Order Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium">Platform</label>
              <select
                value={selectedPlatform}
                onChange={(e) => {
                  setSelectedPlatform(e.target.value)
                  setSelectedService('')
                }}
                className="w-full p-2 border rounded-md bg-background"
              >
                {platforms.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Service</label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full p-2 border rounded-md bg-background"
              >
                <option value="">Select a service</option>
                {availableServices.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (min: {s.minQuantity}, max: {s.maxQuantity})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Target Username</label>
              <Input
                placeholder="Enter username or URL"
                value={targetUsername}
                onChange={(e) => setTargetUsername(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Quantity</label>
              <div className="flex items-center gap-4">
                <Input
                  type="number"
                  min={service?.minQuantity || 0}
                  max={service?.maxQuantity || 100000}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="w-32"
                />
                <span className="text-sm text-muted-foreground">
                  {service ? `Min: ${service.minQuantity} | Max: ${service.maxQuantity}` : 'Select a service'}
                </span>
              </div>
            </div>

            {price > 0 && (
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-lg font-semibold">
                  Total: <span className="text-primary">${price.toFixed(2)}</span>
                </p>
                <p className="text-sm text-muted-foreground">
                  {quantity} × ${service?.pricePerUnit || 0} per unit
                </p>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={isLoading || !selectedService || !targetUsername}>
              {isLoading ? 'Creating...' : 'Proceed to Checkout'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
