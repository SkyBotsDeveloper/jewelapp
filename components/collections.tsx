import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    id: "earrings",
    name: "Earrings",
    description:
      "From delicate studs to statement drops, discover earrings that frame your face beautifully and elevate any outfit.",
    image: "/beautiful-earrings-collection-display.jpg",
    category: "Earrings",
  },
  {
    id: "necklace",
    name: "Necklaces",
    description: "Elegant chains and pendants that add the perfect finishing touch to any outfit.",
    image: "/elegant-gold-necklace-collection.jpg",
    category: "Necklace",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Bold, beautiful, and unforgettable. Complete your look with our stunning accessories.",
    image: "/jewelry-accessories-hair-clips-brooches.jpg",
    category: "Accessories",
  },
]

export function Collections() {
  return (
    <section className="py-16 md:py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
            A Touch of Glamour
          </p>
          <h2 className="text-3xl md:text-4xl font-medium">Explore Collections</h2>
        </div>

        {/* Collections Grid - Updated with links */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              className={`group relative rounded-2xl overflow-hidden ${
                index === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-2" : ""
              }`}
            >
              <div className={`aspect-[4/3] ${index === 0 ? "lg:aspect-auto lg:h-full" : ""}`}>
                <img
                  src={collection.image || "/placeholder.svg"}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-medium text-card mb-2">{collection.name}</h3>
                <p className="text-sm text-card/80 mb-4 line-clamp-2 font-[var(--font-inter)]">
                  {collection.description}
                </p>
                <Button variant="secondary" size="sm" className="group/btn" asChild>
                  <Link href={`/shop?category=${collection.category}`}>
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
