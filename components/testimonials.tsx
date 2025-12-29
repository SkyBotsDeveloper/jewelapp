import { Quote } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Aahana",
    location: "Uttar Pradesh",
    content:
      "Had a very good experience shopping from your site. The chain was awesome and the price was at par with the current market rates. Thank you!",
  },
  {
    id: 2,
    name: "Sunita",
    location: "Uttar Pradesh",
    content:
      "As beautiful as it is shown... so happy and satisfied to receive it. Would love to be in touch in future as well. Immediate response from the team... completely trustworthy!",
  },
]

export function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2 font-[var(--font-inter)]">
            Recognition
          </p>
          <h2 className="text-3xl md:text-4xl font-medium">What Our Customers Say</h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border">
              <Quote className="h-8 w-8 text-primary/30 mb-4" />
              <p className="text-lg leading-relaxed mb-6 font-[var(--font-inter)]">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-sm font-semibold text-primary">{testimonial.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground font-[var(--font-inter)]">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
