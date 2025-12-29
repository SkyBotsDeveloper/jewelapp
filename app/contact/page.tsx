import { Mail, Phone, Instagram, Facebook, MapPin, Clock } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Contact Us | The Hidden Gem",
  description: "Get in touch with The Hidden Gem for any queries about our jewellery collection",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-16">
          {/* Page Header */}
          <div className="text-center mb-12 md:mb-16">
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
              Get In Touch
            </p>
            <h1 className="text-3xl md:text-4xl font-medium mb-4">Contact Us</h1>
            <p className="text-muted-foreground max-w-xl mx-auto font-[var(--font-inter)]">
              Have questions about our jewellery or need help with an order? We'd love to hear from you!
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-4xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-medium mb-6">Reach Out to Us</h2>
                <div className="space-y-6">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/918957938643"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl bg-green-50 border border-green-200 hover:bg-green-100 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
                      <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-medium group-hover:text-green-700">WhatsApp (Preferred)</h3>
                      <p className="text-sm text-muted-foreground font-[var(--font-inter)]">+91 89579 38643</p>
                      <p className="text-xs text-green-600 mt-1 font-[var(--font-inter)]">
                        Click to chat - Fastest response!
                      </p>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:thehiddengem47@gmail.com"
                    className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium group-hover:text-primary">Email</h3>
                      <p className="text-sm text-muted-foreground font-[var(--font-inter)]">thehiddengem47@gmail.com</p>
                      <p className="text-xs text-muted-foreground mt-1 font-[var(--font-inter)]">
                        We reply within 24 hours
                      </p>
                    </div>
                  </a>

                  {/* Phone */}
                  <a
                    href="tel:+918957938643"
                    className="flex items-start gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-medium group-hover:text-primary">Phone</h3>
                      <p className="text-sm text-muted-foreground font-[var(--font-inter)]">+91 89579 38643</p>
                      <p className="text-xs text-muted-foreground mt-1 font-[var(--font-inter)]">
                        Available 10 AM - 8 PM
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Business Hours */}
              <div className="p-6 rounded-xl bg-secondary/50">
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </h3>
                <div className="space-y-2 text-sm font-[var(--font-inter)]">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Saturday</span>
                    <span>10:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>12:00 PM - 6:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="space-y-8">
              <div>
                <h2 className="text-xl font-medium mb-6">Follow Us</h2>
                <div className="space-y-4">
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/thehiddengemjewellary"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-pink-200 hover:from-purple-100 hover:to-pink-100 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Instagram className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Instagram</h3>
                      <p className="text-sm text-muted-foreground font-[var(--font-inter)]">@thehiddengemjewellary</p>
                    </div>
                    <span className="text-xs bg-pink-100 text-pink-700 px-2 py-1 rounded-full font-[var(--font-inter)]">
                      Follow
                    </span>
                  </a>

                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/people/The-Hidden-gem"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                      <Facebook className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">Facebook</h3>
                      <p className="text-sm text-muted-foreground font-[var(--font-inter)]">The Hidden Gem</p>
                    </div>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-[var(--font-inter)]">
                      Like
                    </span>
                  </a>
                </div>
              </div>

              {/* Quick Help */}
              <div className="p-6 rounded-xl bg-primary/10 border border-primary/20">
                <h3 className="font-medium mb-3">Need Quick Help?</h3>
                <p className="text-sm text-muted-foreground mb-4 font-[var(--font-inter)]">
                  For fastest response, message us on WhatsApp. We typically respond within minutes!
                </p>
                <Button asChild className="w-full">
                  <a href="https://wa.me/918957938643" target="_blank" rel="noopener noreferrer">
                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </Button>
              </div>

              {/* Shipping Info */}
              <div className="p-6 rounded-xl bg-secondary/50">
                <h3 className="font-medium mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping Info
                </h3>
                <div className="space-y-2 text-sm font-[var(--font-inter)]">
                  <p className="text-muted-foreground">We deliver all across India!</p>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Charge</span>
                    <span>₹100</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Free Delivery</span>
                    <span className="text-green-600">Orders above ₹1000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
