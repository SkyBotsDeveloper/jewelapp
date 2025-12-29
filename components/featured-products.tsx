import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { AddToCartButton } from "@/components/add-to-cart-button"

export async function FeaturedProducts() {
  const supabase = await createClient()

  // Fetch featured products from database
  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("featured", true)
    .eq("in_stock", true)
    .order("created_at", { ascending: false })
    .limit(6)

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
              Curated for You
            </p>
            <h2 className="text-3xl md:text-4xl font-medium">Featured Products</h2>
          </div>
          <Link
            href="/shop"
            className="group flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors font-[var(--font-inter)]"
          >
            See All Bestsellers
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {products.map((product) => {
              const discount =
                product.original_price > product.price
                  ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
                  : 0

              return (
                <div key={product.id} className="group">
                  <Link href={`/shop/${product.id}`}>
                    <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary mb-3">
                      <img
                        src={product.image_url || "/placeholder.svg?height=300&width=300&query=jewellery"}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {product.featured && (
                        <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px]">
                          Bestseller
                        </Badge>
                      )}
                      {discount > 0 && (
                        <Badge variant="secondary" className="absolute top-2 right-2 text-[10px]">
                          {discount}% Off
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-2 mt-1 mb-2">
                    {discount > 0 && (
                      <span className="text-sm line-through text-muted-foreground font-[var(--font-inter)]">
                        ₹{product.original_price}
                      </span>
                    )}
                    <span className="text-sm font-semibold text-primary font-[var(--font-inter)]">
                      ₹{product.price}
                    </span>
                  </div>
                  <AddToCartButton
                    product={{
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      originalPrice: product.original_price,
                      image: product.image_url,
                    }}
                    className="w-full text-xs h-8"
                  />
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground font-[var(--font-inter)]">
              No featured products available. Check back soon!
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
