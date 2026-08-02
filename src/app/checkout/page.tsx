"use client"

import { useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { useSession } from "next-auth/react"
import { useQuery, useMutation } from "@tanstack/react-query"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"
import { Button } from "@/components/ui/Button"
import { toast } from "react-hot-toast"
import { motion } from "framer-motion"
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

// Define gateways locally – no server‑side imports here
const GATEWAYS = [
  { id: 'stripe', name: 'Stripe', description: 'Credit / Debit Card' },
  // Add PayPal, Telebirr, etc. later
]

function StripePaymentForm({ clientSecret, onSuccess, onError }: { clientSecret: string, onSuccess: () => void, onError: (error: string) => void }) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setIsLoading(true)
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/orders`,
      },
    })

    if (error) {
      onError(error.message || "Payment failed")
    } else {
      onSuccess()
    }
    setIsLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <Button type="submit" className="w-full" disabled={isLoading || !stripe}>
        {isLoading ? "Processing..." : "Pay Now"}
      </Button>
    </form>
  )
}

export default function CheckoutPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const searchParams = useSearchParams()
  const orderId = searchParams.get("orderId")

  const [selectedMethod, setSelectedMethod] = useState("stripe")
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  const { data: order, isLoading } = useQuery({
    queryKey: ["order", orderId],
    queryFn: async () => {
      const res = await fetch(`/api/orders/${orderId}`, { cache: 'no-store' })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Failed to fetch order")
      }
      return res.json()
    },
    enabled: !!orderId && !!session,
  })

  const { mutate: createPayment, isPending } = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, method: selectedMethod }),
      })
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Payment initiation failed")
      }
      return res.json()
    },
    onSuccess: (data) => {
      if (data.clientSecret) {
        setClientSecret(data.clientSecret)
        toast.success("Payment initialized. Enter your card details.")
      } else {
        router.push(`/orders/${orderId}`)
      }
    },
    onError: (error: any) => {
      toast.error(error.message)
    },
  })

  const handlePaymentSuccess = () => {
    toast.success("Payment successful!")
    router.push(`/orders/${orderId}`)
  }

  const handlePaymentError = (error: string) => {
    toast.error(error)
  }

  if (isLoading) {
    return <div className="flex justify-center items-center h-64">Loading order...</div>
  }

  if (!order) {
    return <div className="text-center py-12">Order not found</div>
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-6 space-y-6"
    >
      <h1 className="text-3xl font-bold">Checkout</h1>

      <div className="grid md:grid-cols-5 gap-6">
        <div className="md:col-span-3 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p><strong>Service:</strong> {order.service}</p>
                <p><strong>Platform:</strong> {order.platform}</p>
                <p><strong>Quantity:</strong> {order.quantity}</p>
                <p><strong>Target:</strong> {order.targetUsername}</p>
                <p className="text-2xl font-bold text-primary">
                  Total: ${order.price.toFixed(2)} {order.currency}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {GATEWAYS.map((gateway) => (
                  <div
                    key={gateway.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedMethod === gateway.id ? "border-primary bg-primary/5" : "hover:shadow"
                    }`}
                    onClick={() => {
                      setSelectedMethod(gateway.id)
                      setClientSecret(null) // Reset client secret when changing method
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold">{gateway.name[0]}</span>
                      </div>
                      <div>
                        <p className="font-medium">{gateway.name}</p>
                        <p className="text-xs text-muted-foreground">{gateway.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Pay Now</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">You are about to pay:</p>
                <p className="text-3xl font-bold text-primary">
                  ${order.price.toFixed(2)}
                </p>
              </div>

              {selectedMethod === "stripe" && !clientSecret && (
                <Button className="w-full" onClick={() => createPayment()} disabled={isPending}>
                  {isPending ? "Initializing..." : "Initialize Payment"}
                </Button>
              )}

              {selectedMethod === "stripe" && clientSecret && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <StripePaymentForm
                    clientSecret={clientSecret}
                    onSuccess={handlePaymentSuccess}
                    onError={handlePaymentError}
                  />
                </Elements>
              )}

              {selectedMethod !== "stripe" && (
                <Button className="w-full" onClick={() => createPayment()} disabled={isPending}>
                  {isPending ? "Processing..." : `Pay with ${GATEWAYS.find(g => g.id === selectedMethod)?.name || "Card"}`}
                </Button>
              )}

              <p className="text-xs text-center text-muted-foreground">
                🔒 Secure payment. Your information is safe.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}
