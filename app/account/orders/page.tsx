import { getSupabaseServerClient } from "@/lib/supabase/server"
import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function OrdersPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // In a real app, you would fetch orders from the database
  const orders: any[] = []

  return (
    <div className="bg-card rounded-lg p-6 shadow-sm border">
      <h1 className="text-2xl font-semibold mb-6 text-foreground">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-lg font-medium text-foreground mb-2">No orders yet</h2>
          <p className="text-muted-foreground mb-6">{"When you place an order, it will appear here."}</p>
          <Link href="/">
            <Button>Start Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">Order #{order.id}</p>
                <p className="text-sm text-muted-foreground">{order.date}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">₹{order.total}</p>
                <p className="text-sm text-muted-foreground">{order.status}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
