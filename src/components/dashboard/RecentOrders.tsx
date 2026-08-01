import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card"

// Mock data – replace with real API call later
const mockOrders = [
  { id: "ORD-001", service: "Instagram Followers", status: "Completed", date: "2024-01-15", amount: "$29.99" },
  { id: "ORD-002", service: "TikTok Likes", status: "Processing", date: "2024-01-14", amount: "$19.99" },
  { id: "ORD-003", service: "YouTube Views", status: "Pending", date: "2024-01-13", amount: "$49.99" },
]

export function RecentOrders() {
  return (
    <div className="space-y-4">
      {mockOrders.map((order) => (
        <div key={order.id} className="flex items-center justify-between border-b pb-2">
          <div>
            <p className="font-medium">{order.service}</p>
            <p className="text-sm text-muted-foreground">{order.id}</p>
          </div>
          <div className="text-right">
            <p className="font-medium">{order.amount}</p>
            <p className="text-sm text-muted-foreground">{order.status}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
