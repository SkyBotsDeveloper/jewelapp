import { Tag } from "lucide-react"

export function PromoBanner() {
  const promos = [
    { code: "GEMXTY", discount: "10%", minPurchase: 500, maxDiscount: 1000 },
    { code: "Hiddengemzxc", discount: "10%", minPurchase: 300, maxDiscount: 1000 },
  ]

  return (
    <section className="bg-secondary py-4 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {promos.map((promo, index) => (
            <div key={index} className="flex items-center gap-3">
              <Tag className="h-4 w-4 text-primary" />
              <p className="text-sm font-[var(--font-inter)]">
                <span className="font-medium">Get {promo.discount} off</span>
                <span className="text-muted-foreground"> - Min ₹{promo.minPurchase} | Code: </span>
                <span className="font-semibold text-primary">{promo.code}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
