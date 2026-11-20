"use client";

import { useState } from "react";
import { Sprout, Play, ArrowRight } from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 

// CTA Section
export default function CTASection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <>
      <section id="cta" className="py-16 md:py-24 bg-gradient-to-r from-[#39b54a] to-[#8cc63f]">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
             Build, Scale, and Trade with Confidence
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
              Join thousands of alfalfa growers and processors who are achieving higher quality and better prices with El-meena Farms
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="xl" 
                className="!bg-white !text-[#39b54a] hover:!bg-[#efe1d1] border-white"
                leftIcon={<Sprout className="h-6 w-6" />}
                onClick={() => setIsJoinModalOpen(true)}
              >
                Get Started (Comming soon)
              </Button>
              <Button 
                variant="outline" 
                size="xl"
                className="border-white text-white hover:bg-[#39b54a]"
                leftIcon={<Play className="h-6 w-6" />}
              >
                Watch Demo (Comming soon)
              </Button>
            </div>
            
            <p className="mt-6 text-white/80 text-sm">
              No credit card required • Free consultation • Expert support
            </p>
          </div>
        </div>
      </section>

      {/* Join Us Modal for CTA Section */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </>
  );
}