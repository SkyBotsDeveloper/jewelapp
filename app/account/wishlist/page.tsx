import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function WishlistPage() {
  const supabase = await getSupabaseServerClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // In a real app, you would fetch wishlist items from the database
  const wishlistItems: any[] = []

  return (
    <div className="bg-card rounded-lg p-6 shadow-sm border">
      <h1 className="text-2xl font-semibold mb-6 text-foreground">My Wishlist</h1>

      {wishlistItems.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-lg font-medium text-foreground mb-2">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">Save items you love by clicking the heart icon on any product.</p>
          <Link href="/">
            <Button>Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="border rounded-lg p-4">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="w-full h-40 object-cover rounded-md mb-3"
              />
              <p className="font-medium">{item.name}</p>
              <p className="text-primary">₹{item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
