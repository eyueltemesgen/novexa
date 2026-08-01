"use client"

import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { toast } from 'react-hot-toast'
import { Switch } from '@/components/ui/Switch'
import { Loader2, Save } from 'lucide-react'

interface GatewaySettings {
  stripe: boolean
  paypal: boolean
  apple_pay: boolean
  google_pay: boolean
  telebirr: boolean
  chapa: boolean
  cbe_birr: boolean
  amole: boolean
  hellocash: boolean
  mpesa: boolean
}

export default function AdminSettingsPage() {
  const queryClient = useQueryClient()
  const [gateways, setGateways] = useState<GatewaySettings | null>(null)
  const [defaultCurrency, setDefaultCurrency] = useState('USD')

  const { data: settings, isLoading } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: async () => {
      const res = await fetch('/api/admin/settings')
      if (!res.ok) throw new Error('Failed to fetch settings')
      return res.json()
    },
  })

  useEffect(() => {
    if (settings) {
      setGateways(settings.paymentGateways || {})
      setDefaultCurrency(settings.defaultCurrency || 'USD')
    }
  }, [settings])

  const updateMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to update settings')
      }
      return res.json()
    },
    onSuccess: () => {
      toast.success('Settings saved successfully')
      queryClient.invalidateQueries({ queryKey: ['admin-settings'] })
    },
    onError: (error: any) => {
      toast.error(error.message || 'Failed to save settings')
    },
  })

  const handleToggle = (key: keyof GatewaySettings) => {
    if (!gateways) return
    setGateways({ ...gateways, [key]: !gateways[key] })
  }

  const handleSave = () => {
    if (!gateways) return
    updateMutation.mutate({
      paymentGateways: gateways,
      defaultCurrency,
    })
  }

  if (isLoading) return <div className="flex justify-center items-center h-64">Loading settings...</div>
  if (!gateways) return <div className="text-center py-12">No settings found</div>

  const gatewayLabels: Record<keyof GatewaySettings, string> = {
    stripe: 'Stripe',
    paypal: 'PayPal',
    apple_pay: 'Apple Pay',
    google_pay: 'Google Pay',
    telebirr: 'Telebirr',
    chapa: 'Chapa',
    cbe_birr: 'CBE Birr',
    amole: 'Amole',
    hellocash: 'HelloCash',
    mpesa: 'M‑Pesa',
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Settings</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Payment Gateways</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(Object.keys(gateways) as Array<keyof GatewaySettings>).map((key) => (
              <div key={key} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{gatewayLabels[key]}</span>
                <Switch
                  checked={gateways[key]}
                  onCheckedChange={() => handleToggle(key)}
                />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Default Currency</label>
            <select
              value={defaultCurrency}
              onChange={(e) => setDefaultCurrency(e.target.value)}
              className="w-full p-2 border rounded-md bg-background"
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="ETB">ETB (Br)</option>
              <option value="AED">AED (د.إ)</option>
              <option value="SAR">SAR (﷼)</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button
          onClick={handleSave}
          disabled={updateMutation.isPending}
          className="gap-2"
        >
          {updateMutation.isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
