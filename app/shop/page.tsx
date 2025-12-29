import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"

export const metadata = {
  title: "Shop | The Hidden Gem",
  description: "Browse our collection of beautiful jewellery pieces",
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const supabase = await createClient()

  let query = supabase.from("products").select("*").eq("in_stock", true).order("created_at", { ascending: false })

  if (category) {
    query = query.eq("category", category)
  }

  const { data: products } = await query

  const categories = ["All", "Earrings", "Necklace", "Bracelet", "Ring", "Accessories"]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          {/* Page Header */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl font-medium mb-3">Shop All Jewellery</h1>
            <p className="text-muted-foreground font-[var(--font-inter)]">
              Discover our curated collection of timeless pieces
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8 md:mb-12">
            {categories.map((cat) => {
              const isActive = cat === "All" ? !category : category === cat
              return (
                <a
                  key={cat}
                  href={cat === "All" ? "/shop" : `/shop?category=${cat}`}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors font-[var(--font-inter)] ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat}
                </a>
              )
            })}
          </div>

          {/* Products Grid */}
          {products && products.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  originalPrice={product.original_price}
                  image={product.image_url}
                  featured={product.featured}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-muted-foreground">No products found in this category.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
