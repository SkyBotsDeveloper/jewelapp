import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { PromoBanner } from "@/components/promo-banner"
import { FeaturedProducts } from "@/components/featured-products"
import { Collections } from "@/components/collections"
import { Testimonials } from "@/components/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <PromoBanner />
      <FeaturedProducts />
      <Collections />
      <Testimonials />
      <Footer />
    </main>
  )
}
