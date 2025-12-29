"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { AddToCartButton } from "@/components/add-to-cart-button"

interface ProductCardProps {
  id: string
  name: string
  price: number
  originalPrice: number
  image: string
  featured?: boolean
}

export function ProductCard({ id, name, price, originalPrice, image, featured }: ProductCardProps) {
  const discount = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0

  return (
    <div className="group">
      <Link href={`/shop/${id}`}>
        <div className="relative aspect-square rounded-lg overflow-hidden bg-secondary mb-3">
          <img
            src={image || "/placeholder.svg?height=300&width=300&query=jewellery"}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {featured && (
            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px]">Bestseller</Badge>
          )}
          {discount > 0 && (
            <Badge variant="secondary" className="absolute top-2 right-2 text-[10px]">
              {discount}% Off
            </Badge>
          )}
        </div>
        <h3 className="text-sm font-medium line-clamp-2 group-hover:text-primary transition-colors">{name}</h3>
      </Link>
      <div className="flex items-center gap-2 mt-1 mb-2">
        {discount > 0 && (
          <span className="text-sm line-through text-muted-foreground font-[var(--font-inter)]">₹{originalPrice}</span>
        )}
        <span className="text-sm font-semibold text-primary font-[var(--font-inter)]">₹{price}</span>
      </div>
      <AddToCartButton product={{ id, name, price, originalPrice, image }} className="w-full text-xs h-8" />
    </div>
  )
}
