import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4 font-[var(--font-inter)]">
              Timeless Elegance
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight text-balance mb-6">
              Discover the Perfect Pairing to Enhance Your Style
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0 font-[var(--font-inter)]">
              From classic designs to bold statement pieces, find jewellery that speaks to your unique personality.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="group">
                Shop Now
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline">
                Explore Collections
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
              <img
                src="/elegant-gold-and-pearl-earrings-on-cream-fabric.jpg"
                alt="Elegant jewellery display"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-4 -left-4 md:bottom-8 md:-left-8 bg-card p-4 md:p-6 rounded-xl shadow-lg">
              <p className="text-xs text-muted-foreground mb-1 font-[var(--font-inter)]">Free Delivery</p>
              <p className="text-lg font-semibold">Above ₹1000</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
