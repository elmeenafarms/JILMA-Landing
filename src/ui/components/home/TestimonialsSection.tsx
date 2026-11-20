"use client";

import { Users, User, Star } from "lucide-react";
import { Card } from "~/ui/primitives/card"; 
import { CardContent } from "~/ui/primitives/card"; 

// Testimonials Section
export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Abubakar Mustapha",
      role: "Alfalfa Farmer, Jigawa State",
      content: "El-meena helped me achieve RFQ scores over 200 consistently. Direct processor connections increased my income by 35%.",
      rating: 5,
      imageColor: "bg-[#efe1d1]/30"
    },
    {
      name: "Dairy Farms Ltd.",
      role: "Dairy Producer, Saudi Arabia",
      content: "Consistent high-quality alfalfa supply has improved our milk production by 15%. The quality testing gives us confidence.",
      rating: 5,
      imageColor: "bg-[#8cc63f]/10"
    },
    {
      name: "Green Processors",
      role: "Hay Processor, Egypt",
      content: "The moisture monitoring and processing tools have reduced our spoilage by 40%. Great platform for quality control.",
      rating: 5,
      imageColor: "bg-blue-50"
    }
  ];

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#efe1d1]/20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
            <Users className="h-4 w-4" />
            Success Stories
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by <span className="text-[#39b54a]">2,500+ Alfalfa Growers</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join alfalfa producers and processors who have transformed their operations with our platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} hoverEffect className="relative">
              <div className="absolute -top-4 left-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
                  <div className={`h-10 w-10 rounded-full ${testimonial.imageColor} flex items-center justify-center`}>
                    <User className="h-6 w-6 text-gray-600" />
                  </div>
                </div>
              </div>
              <CardContent className="pt-12">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-amber-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 italic mb-6">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-[#39b54a]">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "₦10B+", label: "Annual Hay Volume" },
            { value: "98%", label: "Quality Satisfaction" },
            { value: "35%", label: "Avg. Income Increase" },
            { value: "RFQ 200+", label: "Average Quality Score" }
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#39b54a] mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}