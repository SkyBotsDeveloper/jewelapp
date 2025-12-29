import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Collections | The Hidden Gem",
  description: "Explore our curated jewellery collections",
}

const collections = [
  {
    id: "earrings",
    name: "Earrings",
    description: "From delicate studs to statement drops, discover earrings that frame your face beautifully.",
    image: "/beautiful-earrings-collection-display.jpg",
    count: "50+ Designs",
  },
  {
    id: "necklace",
    name: "Necklaces",
    description: "Elegant chains and pendants that add the perfect finishing touch to any outfit.",
    image: "/elegant-gold-necklace-collection.jpg",
    count: "30+ Designs",
  },
  {
    id: "bracelet",
    name: "Bracelets",
    description: "Delicate bangles and charm bracelets to adorn your wrists with style.",
    image: "/gold-bracelet-bangle-collection.jpg",
    count: "25+ Designs",
  },
  {
    id: "ring",
    name: "Rings",
    description: "Statement rings and delicate bands for every occasion and style.",
    image: "/beautiful-ring-collection-jewelry.jpg",
    count: "20+ Designs",
  },
  {
    id: "accessories",
    name: "Accessories",
    description: "Hair clips, brooches, and more to complete your perfect look.",
    image: "/jewelry-accessories-hair-clips-brooches.jpg",
    count: "15+ Designs",
  },
]

export default function CollectionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          {/* Page Header */}
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
              A Touch of Glamour
            </p>
            <h1 className="text-3xl md:text-4xl font-medium mb-4">Explore Collections</h1>
            <p className="text-muted-foreground max-w-xl mx-auto font-[var(--font-inter)]">
              Discover our carefully curated collections, each designed to bring out your unique style and elegance.
            </p>
          </div>

          {/* Collections Grid */}
          <div className="space-y-8">
            {collections.map((collection, index) => (
              <div
                key={collection.id}
                className={`flex flex-col ${index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} gap-6 md:gap-12 items-center`}
              >
                <div className="w-full md:w-1/2">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-secondary">
                    <img
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
                <div className="w-full md:w-1/2 text-center md:text-left">
                  <p className="text-sm text-muted-foreground mb-2 font-[var(--font-inter)]">{collection.count}</p>
                  <h2 className="text-2xl md:text-3xl font-medium mb-4">{collection.name}</h2>
                  <p className="text-muted-foreground mb-6 font-[var(--font-inter)]">{collection.description}</p>
                  <Button asChild>
                    <Link href={`/shop?category=${collection.name}`}>
                      Shop {collection.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
