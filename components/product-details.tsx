"use client"

import Link from "next/link"
import { ArrowLeft, Truck, Shield, RotateCcw } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { AddToCartButton } from "@/components/add-to-cart-button"

interface Product {
  id: string
  name: string
  description: string
  price: number
  original_price: number
  image_url: string
  category: string
  featured: boolean
  in_stock: boolean
}

export function ProductDetails({ product }: { product: Product }) {
  const discount =
    product.original_price > product.price
      ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
      : 0

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 font-[var(--font-inter)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Product Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
          <img
            src={product.image_url || "/placeholder.svg?height=600&width=600&query=jewellery"}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.featured && (
            <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">Bestseller</Badge>
          )}
          {discount > 0 && (
            <Badge variant="secondary" className="absolute top-4 right-4">
              {discount}% Off
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2 font-[var(--font-inter)]">
            {product.category}
          </p>
          <h1 className="text-2xl md:text-3xl font-medium mb-4">{product.name}</h1>

          <div className="flex items-center gap-3 mb-6">
            {discount > 0 && (
              <span className="text-xl line-through text-muted-foreground font-[var(--font-inter)]">
                ₹{product.original_price}
              </span>
            )}
            <span className="text-2xl font-semibold text-primary font-[var(--font-inter)]">₹{product.price}</span>
            {discount > 0 && (
              <Badge variant="outline" className="text-green-600 border-green-600">
                Save ₹{product.original_price - product.price}
              </Badge>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed mb-8 font-[var(--font-inter)]">{product.description}</p>

          {product.in_stock ? (
            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                price: product.price,
                originalPrice: product.original_price,
                image: product.image_url,
              }}
              className="w-full md:w-auto md:px-12 h-12 text-base"
            />
          ) : (
            <Badge variant="secondary" className="w-fit text-base px-6 py-2">
              Out of Stock
            </Badge>
          )}

          {/* Features */}
          <div className="mt-8 pt-8 border-t space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Truck className="h-5 w-5 text-muted-foreground" />
              <span className="font-[var(--font-inter)]">₹100 delivery | Free above ₹1000</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="font-[var(--font-inter)]">Quality guaranteed</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <RotateCcw className="h-5 w-5 text-muted-foreground" />
              <span className="font-[var(--font-inter)]">Easy returns within 7 days</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
