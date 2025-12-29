import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Sparkles, Heart, Award, Truck } from "lucide-react"

export const metadata = {
  title: "About Us | The Hidden Gem",
  description: "Learn about The Hidden Gem - your destination for timeless jewellery pieces",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
              Our Story
            </p>
            <h1 className="text-3xl md:text-5xl font-medium mb-6">The Hidden Gem</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-[var(--font-inter)] leading-relaxed">
              We believe that every woman deserves to sparkle. Our carefully curated collection of jewellery combines
              timeless elegance with affordable luxury.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center max-w-5xl mx-auto">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <img
                  src="/elegant-jewellery-store-display.jpg"
                  alt="The Hidden Gem Store"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-medium mb-6">Where Beauty Meets Affordability</h2>
                <div className="space-y-4 text-muted-foreground font-[var(--font-inter)] leading-relaxed">
                  <p>
                    The Hidden Gem was born from a simple belief: beautiful jewellery shouldn't cost a fortune. We
                    started with a passion for finding stunning pieces that make every woman feel special without
                    breaking the bank.
                  </p>
                  <p>
                    Each piece in our collection is carefully selected for its quality, design, and the joy it brings to
                    those who wear it. From classic designs that never go out of style to bold statement pieces that
                    turn heads, we have something for every taste and occasion.
                  </p>
                  <p>
                    We take pride in offering personal service and ensuring that every customer finds their perfect
                    piece. When you shop with The Hidden Gem, you're not just buying jewellery – you're discovering a
                    treasure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-medium">Why Choose Us</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              <div className="text-center p-6 rounded-2xl bg-background">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Curated Collection</h3>
                <p className="text-sm text-muted-foreground font-[var(--font-inter)]">
                  Handpicked pieces that blend elegance with everyday wearability
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-background">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Affordable Luxury</h3>
                <p className="text-sm text-muted-foreground font-[var(--font-inter)]">
                  Beautiful jewellery at prices that won't break the bank
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-background">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Quality Assured</h3>
                <p className="text-sm text-muted-foreground font-[var(--font-inter)]">
                  Every piece is checked for quality before shipping
                </p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-background">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Truck className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-medium mb-2">Pan India Delivery</h3>
                <p className="text-sm text-muted-foreground font-[var(--font-inter)]">
                  We deliver all across India with careful packaging
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
