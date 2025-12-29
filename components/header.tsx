"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { UserMenu } from "@/components/user-menu"
import { useCart } from "@/contexts/cart-context"
import { CartDrawer } from "@/components/cart-drawer"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { totalItems } = useCart()

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Mobile Menu Button */}
            <button className="md:hidden p-2 -ml-2" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl md:text-2xl font-semibold tracking-wide text-foreground">The Hidden Gem</span>
            </Link>

            {/* Desktop Navigation - Updated links to actual pages */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/shop"
                className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]"
              >
                Shop
              </Link>
              <Link
                href="/collections"
                className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]"
              >
                Collections
              </Link>
              <Link
                href="/about"
                className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors font-[var(--font-inter)]"
              >
                Contact
              </Link>
            </nav>

            {/* Right Icons - Added cart drawer trigger with item count */}
            <div className="flex items-center gap-2">
              <UserMenu />
              <Button variant="ghost" size="icon" className="relative" onClick={() => setIsCartOpen(true)}>
                <ShoppingBag className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] text-primary-foreground flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation - Updated links */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-4">
                <Link href="/shop" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
                  Shop
                </Link>
                <Link href="/collections" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
                  Collections
                </Link>
                <Link href="/about" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
                  About
                </Link>
                <Link href="/contact" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
                  Contact
                </Link>
                <Link href="/login" className="text-sm tracking-wide py-2" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
              </div>
            </nav>
          )}
        </div>
      </header>

      <CartDrawer open={isCartOpen} onOpenChange={setIsCartOpen} />
    </>
  )
}
