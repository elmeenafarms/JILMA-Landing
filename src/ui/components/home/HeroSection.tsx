"use client";

import { useState } from "react";
import { 
  Sprout, 
  Tractor, 
  Package, 
  Wheat,
  ClipboardList,
  Leaf,
  CheckCircle,
  ArrowRight,
  Play,
  Thermometer,
  BadgeCheck,
  Warehouse
} from "lucide-react";
import { Button } from "~/ui/primitives/button"; 
import  JoinUsModal  from "~/ui/primitives/joinUsModal"; 

export function HeroSection() {
   const [searchQuery, setSearchQuery] = useState("");
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const heroContent = {
    farmer: {
      title: "Empowering Strategic Alfalfa Production",
      subtitle: "Connect with global processors, track premium hay quality, and optimize your alfalfa value chain",
      features: ["Global quality grading", "International processor connections", "Strategic yield optimization", "Smart irrigation management", "Global market access", "Tech-driven operations"],
      cta: "Join as Alfalfa Farmer",
      icon: <Sprout className="h-6 w-6" />
    },
    processor: {
      title: "Source Premium Alfalfa Hay",
      subtitle: "Connect with verified alfalfa growers, ensure consistent quality, and secure supply",
      features: ["Verified alfalfa growers", "Quality testing", "Consistent supply", "Custom processing"],
      cta: "Join as Processor",
      icon: <Warehouse className="h-6 w-6" />
    },
    buyer: {
      title: "Premium Alfalfa Products",
      subtitle: "Source high-quality alfalfa hay, pellets, and cubes directly from producers",
      features: ["Multiple formats", "Lab tested quality", "Traceable origin", "Bulk discounts"],
      cta: "Browse Products",
      icon: <Package className="h-6 w-6" />
    }
  };

  const content = heroContent.farmer;

  return (
    <>
      <section id="hero" className="relative overflow-hidden py-12 md:py-20 bg-gradient-to-br from-[#efe1d1]/10 via-white to-[#8cc63f]/5">
        {/* Background Elements - Reduced opacity */}
        <div className="absolute inset-0 bg-grid-[#39b54a]/[0.01] bg-[length:60px_60px]" />
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#39b54a]/3 to-transparent" />
        
        {/* Floating Alfalfa Icons - More subtle */}
        <div className="absolute top-10 left-10 animate-float-slow">
          <Sprout className="h-8 w-8 text-[#39b54a]/20" />
        </div>
        <div className="absolute top-20 right-20 animate-float-medium">
          <Wheat className="h-10 w-10 text-[#8cc63f]/20" />
        </div>
        <div className="absolute bottom-32 left-1/4 animate-float-fast">
          <ClipboardList className="h-6 w-6 text-[#39b54a]/20" />
        </div>

        {/* Alfalfa Field Background Image - Reduced opacity */}
        <div 
          className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-3/4 opacity-20 md:opacity-25 lg:opacity-30 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
            maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 20%, rgba(0,0,0,0) 60%)',
            WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 0%, rgba(0,0,0,0.3) 20%, rgba(0,0,0,0) 60%)'
          }}
        />

        <div className="relative z-10 container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 lg:space-y-8">
              {/* Badge - Lighter */}
              <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a]">
                <Leaf className="h-4 w-4" />
                <span>Premium Alfalfa Network Since 2023</span>
              </div>

              {/* Title */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900">
                <span className="block bg-gradient-to-r from-[#39b54a] to-[#8cc63f] bg-clip-text text-transparent">
                  {content.title}
                </span>
                <span className="block text-xl sm:text-2xl font-semibold text-gray-600 mt-3 md:mt-4">
                  {content.subtitle}
                </span>
              </h1>

              {/* Features List */}
              <ul className="space-y-3">
                {content.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#efe1d1]/50 shrink-0">
                      <CheckCircle className="h-3 w-3 text-[#39b54a]" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <Button 
                  className="h-12 gap-2 px-6 text-base font-semibold bg-[#39b54a] hover:bg-[#2f9c3e]"
                  onClick={() => setIsJoinModalOpen(true)}
                >
                  {content.icon}
                  {content.cta}
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="h-12 gap-2 px-6 text-base border-[#8cc63f]/50 text-[#39b54a] hover:bg-[#efe1d1]/20">
                  <Play className="h-4 w-4" />
                  View Processing Demo
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#efe1d1]/30">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#39b54a]">2,500+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Alfalfa Growers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#39b54a]">₦10B+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Hay Transactions</div>
                </div>
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-bold text-[#39b54a]">98%</div>
                  <div className="text-xs sm:text-sm text-gray-600">Quality Score</div>
                </div>
              </div>
            </div>

            {/* Right Image/Illustration - Lighter */}
            <div className="relative mt-8 lg:mt-0">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg flex flex-col items-center justify-center p-6">
                {/* Background Image for the Right Card - Lighter */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
                  style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1590247813691-d8e7d2e0ce5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80")',
                  }}
                />
                
                {/* Gradient overlay - Lighter */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#efe1d1]/40 to-[#8cc63f]/40" />
                
                {/* Original content exactly as before */}
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
                  <div className="relative w-full h-48 mb-4">
                    {/* Alfalfa Field Illustration - Lighter */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#39b54a]/10 to-[#8cc63f]/5 rounded-xl">
                      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-r from-[#39b54a]/15 to-[#8cc63f]/15 rounded-t-xl">
                        {/* Alfalfa plants - Lighter */}
                        <div className="absolute left-1/4 bottom-0 w-4 h-12 bg-[#39b54a]/30 rounded-t-md"></div>
                        <div className="absolute left-2/4 bottom-0 w-4 h-16 bg-[#2f9c3e]/30 rounded-t-md"></div>
                        <div className="absolute left-3/4 bottom-0 w-4 h-14 bg-[#39b54a]/30 rounded-t-md"></div>
                      </div>
                    </div>
                    
                    {/* Processing Icons - Lighter */}
                    <div className="absolute top-4 left-4 bg-white/80 p-2 rounded-lg shadow-sm">
                      <Tractor className="h-6 w-6 text-[#39b54a]" />
                    </div>
                    <div className="absolute top-4 right-4 bg-white/80 p-2 rounded-lg shadow-sm">
                      <Thermometer className="h-6 w-6 text-[#39b54a]" />
                    </div>
                    <div className="absolute bottom-12 left-12 bg-white/80 p-2 rounded-lg shadow-sm">
                      <Package className="h-6 w-6 text-[#39b54a]" />
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">Strategic Alfalfa Farming & Processing</h3>
                    <p className="text-sm text-gray-600"> From El-meena farms to global markets: Quality tracking at every stage</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Cards - Lighter */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-3 shadow-lg border border-[#efe1d1]/50 max-w-xs w-40 sm:w-48">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#efe1d1]/50 shrink-0">
                    <Thermometer className="h-4 w-4 text-[#39b54a]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-xs sm:text-sm">Moisture Control</div>
                    <div className="text-xs text-[#39b54a]">Optimal 12-18%</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-3 shadow-lg border border-[#8cc63f]/50 max-w-xs w-40 sm:w-48">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8cc63f]/10 shrink-0">
                    <BadgeCheck className="h-4 w-4 text-[#8cc63f]" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-xs sm:text-sm">RFQ Tagged</div>
                    <div className="text-xs text-[#8cc63f]">Premium quality</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Hero Section */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </>
  );
}