"use client";

import { useState } from "react";
import { 
  Network,
  Award,
  Package,
  ShoppingCart,
  Globe,
  GraduationCap,
  Cpu,
  ArrowRight, 
  Check,
  Sparkles,
  ArrowRightCircle,
  Users,
  Building,
  Layers,
  Truck
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal"; 
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card";

// Services Section
export default function ServicesSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

 const services = [
  {
    title: "Innovation, R&D & Digital Agriculture",
    description: "Advancing Africa's forage sector through research, digital tools, and precision protocols with institutional partnerships.",
    icon: <Cpu className="h-8 w-8 text-[#39b54a]" />,
    features: ["Digital agriculture and analytics", "Research and innovation partnerships", "Precision production and quality protocols"]
  },
  {
    title: "Advisory & Capacity Building",
    description: "Technical and strategic advisory across production, processing, logistics, and export readiness for all stakeholders.",
    icon: <GraduationCap className="h-8 w-8 text-[#39b54a]" />,
    features: ["Expert technical and commercial advisory", "Capacity development and training", "Multi-stakeholder support"]
  },
  {
    title: "Aggregation & Supply Coordination",
    description: "Aggregating certified alfalfa supply to meet scale, consistency, and timing for domestic and international markets.",
    icon: <Network className="h-8 w-8 text-[#39b54a]" />,
    features: ["Certified supply aggregation", "Scale and volume coordination", "Delivery timing management"]
  },
  {
    title: "Market Access & Offtake Leadership",
    description: "Anchoring long-term offtake relationships with global buyers for stable demand and predictable market access.",
    icon: <Globe className="h-8 w-8 text-[#39b54a]" />,
    features: ["Global buyer access", "Multi-year offtake structures", "Price stability and confidence"]
  },
  {
    title: "Platform Orchestration",
    description: "Technology backbone enabling producers, clusters, and SPVs to operate within a standards-driven ecosystem.",
    icon: <Layers className="h-8 w-8 text-[#39b54a]" />,
    features: ["Production oversight", "Quality assurance and certification", "Aggregation and allocation"]
  },
  {
    title: "Quality & Standards Authority",
    description: "Establishing export-grade quality benchmarks and certifying compliance across the supply chain.",
    icon: <Award className="h-8 w-8 text-[#39b54a]" />,
    features: ["Export-grade quality standards", "Compliance certification frameworks", "Quality assurance and traceability"]
  },
  {
    title: "Marketplace & Transaction Infrastructure",
    description: "Structured digital trade framework for discovery, contracting, and transactions with quality validation.",
    icon: <ShoppingCart className="h-8 w-8 text-[#39b54a]" />,
    features: ["Certified digital marketplace framework", "Contract-based trade execution", "Payment facilitation and reconciliation"]
  }
];

  return (
    <>
      <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#efe1d1]/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              What We Do (Our Core Pillars)
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Complete <span className="text-[#39b54a]">Alfalfa Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
             Everything required for successful alfalfa production, processing, and market access—designed for scale, quality, and export readiness.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {services.map((service, index) => (
              <div 
                key={index} 
                className="md:col-span-1 lg:col-span-1"
              >
                <Card className="h-full flex flex-col border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg">
                  <CardHeader className="flex-1">
                    {/* Icon aligned with title */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-shrink-0 flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30">
                        {service.icon}
                      </div>
                      <CardTitle className="text-lg font-semibold text-gray-900 mt-1">
                        {service.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-gray-600 text-sm leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="pt-4 border-t border-[#efe1d1]/30">
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm">
                          <Check className="h-4 w-4 text-[#39b54a] mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      variant="ghost" 
                      className="w-full mt-auto border border-[#efe1d1] hover:bg-[#39b54a]/5 hover:border-[#39b54a]/30 text-[#39b54a]"
                      onClick={() => setIsJoinModalOpen(true)}
                    >
                      <span>Learn More</span>
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>

          {/* Ecosystem Section - Added under the grid */}
          <div className="bg-gradient-to-r from-[#efe1d1]/20 to-[#39b54a]/5 rounded-2xl p-8 md:p-12 border border-[#efe1d1]/50">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  How the Ecosystem Works
                </h3>
                <p className="text-lg text-gray-600">
                
                </p>
              </div>

              {/* Ecosystem Flow */}
           <div className="relative">
  {/* Flow Connector Line - adjusted for 3 steps with emphasis */}
  <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#39b54a]/20 via-[#39b54a]/40 to-[#39b54a]/20 transform -translate-y-1/2"></div>
  
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
    {/* Step 1: Producers & Clusters */}
    <div className="flex flex-col items-center text-center p-6">
      <div className="mb-5 p-5 bg-white rounded-2xl shadow-md border border-[#efe1d1]/50">
        <Users className="h-12 w-12 text-[#39b54a]" />
      </div>
      <h4 className="font-bold text-gray-900 mb-2 text-lg">Producers,Clusters & State SPVs</h4>
      <p className="text-sm text-gray-600">Smallholders and farming clusters</p>
      <ArrowRightCircle className="h-8 w-8 text-[#39b54a]/60 mt-4 hidden lg:block" />
    </div>

    {/* Step 2: El-Meena Platform (Center/Emphasized) */}
    <div className="flex flex-col items-center text-center p-6 lg:scale-110 lg:z-10">
      <div className="mb-5 p-5 bg-white rounded-2xl shadow-lg border-2 border-[#39b54a]/30">
        <Layers className="h-12 w-12 text-[#39b54a]" />
      </div>
      <h4 className="font-bold text-gray-900 mb-2 text-lg">El-Meena Platform</h4>
      <p className="text-sm text-gray-600">Digital orchestration & quality control</p>
      <ArrowRightCircle className="h-8 w-8 text-[#39b54a]/60 mt-4 hidden lg:block" />
    </div>

    {/* Step 3: Domestic & Global Buyers */}
    <div className="flex flex-col items-center text-center p-6">
      <div className="mb-5 p-5 bg-white rounded-2xl shadow-md border border-[#efe1d1]/50">
        <Truck className="h-12 w-12 text-[#39b54a]" />
      </div>
      <h4 className="font-bold text-gray-900 mb-2 text-lg">Domestic & Global Buyers</h4>
      <p className="text-sm text-gray-600">Verified quality alfalfa markets</p>
    </div>
  </div>

  {/* Mobile Flow Arrows */}
  <div className="flex justify-center items-center mt-10 lg:hidden">
    <div className="flex items-center space-x-8">
      <ArrowRightCircle className="h-7 w-7 text-[#39b54a]/60" />
      <ArrowRightCircle className="h-7 w-7 text-[#39b54a]/60" />
    </div>
  </div>
</div>

              {/* Key Differentiator */}
              {/* <div className="mt-12 pt-8 border-t border-[#efe1d1]/30">
                <div className="bg-white rounded-xl p-6 md:p-8 border border-[#39b54a]/20 shadow-sm max-w-2xl mx-auto">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-shrink-0">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#efe1d1]/30">
                        <Sparkles className="h-8 w-8 text-[#39b54a]" />
                      </div>
                    </div>
                    <div className="text-center md:text-left">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">
                        Our Role in the Value Chain
                      </h4>
                      <p className="text-gray-600">
                        We don't farm. Instead, we create the enabling environment for successful 
                        alfalfa production and trade through technology, standards, and market access.
                      </p>
                    </div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Services Section */}
      {/* <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      /> */}
    </>
  );
}