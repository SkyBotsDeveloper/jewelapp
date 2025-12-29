"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, Package, Truck, CreditCard } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/contexts/cart-context"
import { createClient } from "@/lib/supabase/client"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice, deliveryCharge, finalTotal, clearCart } = useCart()
  const [step, setStep] = useState<"details" | "payment" | "confirmation">("details")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderId, setOrderId] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.email && formData.phone && formData.address) {
      setStep("payment")
    }
  }

  const handlePlaceOrder = async () => {
    setIsSubmitting(true)

    try {
      const supabase = createClient()

      // Get current user if logged in
      const {
        data: { user },
      } = await supabase.auth.getUser()

      // Create order in database
      const { data: order, error } = await supabase
        .from("orders")
        .insert({
          user_id: user?.id || null,
          customer_name: formData.name,
          customer_email: formData.email,
          customer_phone: formData.phone,
          shipping_address: formData.address,
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
            image: item.image,
          })),
          total_amount: finalTotal,
          status: "pending",
        })
        .select()
        .single()

      if (error) throw error

      setOrderId(order.id)
      setStep("confirmation")
      clearCart()
    } catch (error) {
      console.error("Error creating order:", error)
      alert("Failed to place order. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (items.length === 0 && step !== "confirmation") {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground/50 mx-auto mb-4" />
            <h1 className="text-2xl font-medium mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6 font-[var(--font-inter)]">
              Add some items to your cart before checking out
            </p>
            <Button asChild>
              <Link href="/shop">Browse Shop</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
          {/* Back Button */}
          {step === "details" && (
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 font-[var(--font-inter)]"
            >
              <ArrowLeft className="h-4 w-4" />
              Continue Shopping
            </Link>
          )}

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className={`flex items-center gap-2 ${step === "details" ? "text-primary" : "text-muted-foreground"}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "details" ? "bg-primary text-primary-foreground" : "bg-secondary"
                }`}
              >
                1
              </div>
              <span className="hidden sm:inline font-[var(--font-inter)]">Details</span>
            </div>
            <div className="w-8 h-px bg-border" />
            <div className={`flex items-center gap-2 ${step === "payment" ? "text-primary" : "text-muted-foreground"}`}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "payment" ? "bg-primary text-primary-foreground" : "bg-secondary"
                }`}
              >
                2
              </div>
              <span className="hidden sm:inline font-[var(--font-inter)]">Payment</span>
            </div>
            <div className="w-8 h-px bg-border" />
            <div
              className={`flex items-center gap-2 ${step === "confirmation" ? "text-primary" : "text-muted-foreground"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step === "confirmation" ? "bg-primary text-primary-foreground" : "bg-secondary"
                }`}
              >
                3
              </div>
              <span className="hidden sm:inline font-[var(--font-inter)]">Confirm</span>
            </div>
          </div>

          {/* Step 1: Details */}
          {step === "details" && (
            <div className="grid md:grid-cols-2 gap-8">
              {/* Form */}
              <div>
                <h1 className="text-2xl font-medium mb-6">Shipping Details</h1>
                <form onSubmit={handleSubmitDetails} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="address">Shipping Address</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Enter your full address with pincode"
                      rows={3}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    Continue to Payment
                  </Button>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-secondary/50 rounded-xl p-6">
                <h2 className="text-lg font-medium mb-4">Order Summary</h2>
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                        <p className="text-sm text-muted-foreground font-[var(--font-inter)]">Qty: {item.quantity}</p>
                        <p className="text-sm font-semibold text-primary font-[var(--font-inter)]">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2 pt-4 border-t">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className={deliveryCharge === 0 ? "text-green-600" : ""}>
                      {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                    <span>Total</span>
                    <span className="text-primary">₹{finalTotal}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === "payment" && (
            <div className="max-w-lg mx-auto text-center">
              <h1 className="text-2xl font-medium mb-2">Pay via PhonePe</h1>
              <p className="text-muted-foreground mb-6 font-[var(--font-inter)]">
                Scan the QR code below to pay <span className="font-semibold text-primary">₹{finalTotal}</span>
              </p>

              {/* QR Code */}
              <div className="bg-foreground rounded-2xl p-6 mb-6 inline-block">
                <img src="/phonepe-qr.png" alt="PhonePe QR Code for payment" className="w-64 h-auto mx-auto" />
              </div>

              <div className="bg-secondary/50 rounded-xl p-6 mb-6 text-left">
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Instructions
                </h3>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside font-[var(--font-inter)]">
                  <li>Open PhonePe, Google Pay, or any UPI app</li>
                  <li>Scan the QR code above</li>
                  <li>
                    Pay the exact amount: <span className="font-semibold text-foreground">₹{finalTotal}</span>
                  </li>
                  <li>Take a screenshot of the payment confirmation</li>
                  <li>Click "I have paid" button below</li>
                  <li>Send the screenshot on WhatsApp for verification</li>
                </ol>
              </div>

              <div className="flex flex-col gap-3">
                <Button size="lg" onClick={handlePlaceOrder} disabled={isSubmitting}>
                  {isSubmitting ? "Processing..." : "I have paid - Place Order"}
                </Button>
                <Button variant="outline" onClick={() => setStep("details")}>
                  Back to Details
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === "confirmation" && (
            <div className="max-w-lg mx-auto text-center py-8">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <Package className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-2xl font-medium mb-2">Order Placed Successfully!</h1>
              <p className="text-muted-foreground mb-6 font-[var(--font-inter)]">
                Your order ID is:{" "}
                <span className="font-mono font-semibold text-foreground">{orderId?.slice(0, 8)}</span>
              </p>

              {/* WhatsApp CTA */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-6">
                <h3 className="font-medium text-green-800 mb-2">Final Step: Confirm Payment</h3>
                <p className="text-sm text-green-700 mb-4 font-[var(--font-inter)]">
                  Send your payment screenshot on WhatsApp to verify and confirm your order.
                </p>
                <Button asChild className="bg-green-600 hover:bg-green-700">
                  <a
                    href={`https://wa.me/918957938643?text=Hi! I just placed an order on The Hidden Gem.%0A%0AOrder ID: ${orderId?.slice(0, 8)}%0AAmount Paid: ₹${finalTotal}%0A%0APlease find my payment screenshot attached.`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Send Payment Screenshot on WhatsApp
                  </a>
                </Button>
              </div>

              <div className="bg-secondary/50 rounded-xl p-6 text-left mb-6">
                <h3 className="font-medium mb-3 flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  What happens next?
                </h3>
                <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside font-[var(--font-inter)]">
                  <li>Send your payment screenshot on WhatsApp</li>
                  <li>We'll verify your payment and confirm the order</li>
                  <li>Your order will be packed and shipped</li>
                  <li>You'll receive tracking updates via WhatsApp</li>
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="outline" asChild>
                  <Link href="/account/orders">View My Orders</Link>
                </Button>
                <Button asChild>
                  <Link href="/shop">Continue Shopping</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
