"use client";

import { useState } from "react";
import { 
  GraduationCap,
  Droplets,
  Package,
  Truck,
  Target,
  Users,
  Briefcase,
  Sparkles,
  ArrowRight,
  CheckCircle
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card"; 

// Advisory Section
export default function AdvisorySection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const advisoryAreas = [
    {
      title: "Alfalfa Production & Agronomy Advisory",
      description: "Optimising field performance through science-led production design and adaptive agronomy.",
      icon: <GraduationCap className="h-6 w-6 text-[#39b54a]" />,
      features: ["Crop establishment and management strategies", "Soil assessment and fertility optimisation", "Yield improvement and cutting optimisation", "Climate- and location-specific best practices"]
    },
    {
      title: "Irrigation & Mechanisation Optimisation",
      description: "Improving efficiency, reliability, and scalability of farm operations.",
      icon: <Droplets className="h-6 w-6 text-[#39b54a]" />,
      features: ["Water-use efficiency and irrigation design", "Mechanisation planning and equipment selection", "Cost-effective operational models", "Progressive automation pathways"]
    },
    {
      title: "Processing, Storage & Quality Systems",
      description: "Preserving quality and consistency from harvest to market.",
      icon: <Package className="h-6 w-6 text-[#39b54a]" />,
      features: ["Post-harvest handling and processing workflows", "Storage systems to maintain export-grade quality", " Quality assurance frameworks aligned with buyer needs", "Certification readiness and continuous improvement"]
    },
    {
      title: "Export Logistics & Trade Enablement",
      description: "Supporting smooth movement from origin to destination markets.",
      icon: <Truck className="h-6 w-6 text-[#39b54a]" />,
      features: ["Export documentation and process alignment", "Shipping and logistics coordination strategies", "Phytosanitary and regulatory readiness", " Risk-aware compliance facilitation"]
    },
    {
      title: "Market Access & Offtake Strategy",
      description: "Positioning supply for reliable, long-term demand.",
      icon: <Target className="h-6 w-6 text-[#39b54a]" />,
      features: ["Market intelligence and demand profiling", "Buyer engagement and relationship structuring", "Contract and pricing strategy support", "Offtake alignment with production capacity"]
    },
    {
      title: "SPV Design & Institutional Advisory",
      description: "Enabling scalable public–private delivery models through SPVs.",
      icon: <Users className="h-6 w-6 text-[#39b54a]" />,
      features: ["SPV structuring and operational design", "Governance and role definition", "Institutional alignment with development objectives", "Funding, investment, and sustainability strategies"]
    }
  ];

  return (
    <>
      <section id="advisory" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#efe1d1]/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              Strategic Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="text-[#39b54a]">Technical & Investment Advisory Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Independent, expert guidance that enables scale, efficiency, and market readiness across the alfalfa value chain
            </p>
          </div>

          {/* Overview & Value Proposition */}
          <div className="mb-20">
            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2">
                <div className="bg-gradient-to-r from-[#efe1d1]/20 to-[#39b54a]/5 rounded-2xl p-8 border border-[#efe1d1]/50">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-white">
                      <Briefcase className="h-8 w-8 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Why Choose El-Meena Advisory?
                      </h3>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Export-Focused Expertise</h4>
                            <p className="text-sm text-gray-600">Deep understanding of international alfalfa quality requirements, buyer specifications, and export market dynamics, translated into practical production and processing guidance.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1"> Practical, On-the-Ground Implementation</h4>
                            <p className="text-sm text-gray-600">Actionable advisory support grounded in real-world operations, from farm layout and irrigation design to processing workflows and export preparation.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Ecosystem & SPV Integration</h4>
                            <p className="text-sm text-gray-600">Advisory services aligned with El-Meena’s digital platform and SPV partnership model, ensuring producers and partners are positioned to participate seamlessly in structured markets.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Designed for Scalable Growth</h4>
                            <p className="text-sm text-gray-600">Support that adapts from smallholder and cluster-based production to large-scale commercial operations, enabling growth without disruption.
</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-[#efe1d1]/50 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-4">Advisory Impact</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                    <span className="text-sm">Increase export readiness </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                    <span className="text-sm">Reduce compliance costs </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                    <span className="text-sm">Improve operational efficiency </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                    <span className="text-sm">Accelerate market entry </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                    <span className="text-sm">Enhance quality consistency </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Advisory Areas */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Advisory <span className="text-[#39b54a]">Areas of Expertise</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our advisory role is to enable capability, strengthen systems, and accelerate participation in structured markets, not to displace local operators or impose rigid controls. We support across every stage of the alfalfa value chain from production design to market delivery
El-Meena Advisory Services combine technical depth, market intelligence, and ecosystem experience to help partners design resilient, export-ready alfalfa operations.

              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {advisoryAreas.map((area, index) => (
                <Card 
                  key={index} 
                  className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg flex flex-col h-full"
                >
                  <CardHeader className="flex-1 pb-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                      {area.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900 mb-3">
                      {area.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 text-sm leading-relaxed mb-4">
                      {area.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 border-t border-[#efe1d1]/30">
                    <div className="space-y-2">
                      {area.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-[#39b54a]"></div>
                          <span className="text-xs text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#39b54a] to-[#8cc63f] rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Alfalfa Operations?
              </h3>
              <p className="text-white/90 mb-8 text-lg">
                Partner with our expert advisory team to optimize your production, ensure compliance, 
                and secure profitable market access.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-[#39b54a] hover:bg-gray-100 px-8 h-12 text-base font-semibold"
                 // onClick={() => setIsJoinModalOpen(true)}
                >
                  Request Advisory Engagement  (Coming Soon)<ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 h-12"
                >
                  Download Advisory Brochure (Coming Soon)
                </Button>
              </div>
              
              {/* <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">50+</div>
                    <div className="text-white/80 text-sm">Expert Advisors</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">100+</div>
                    <div className="text-white/80 text-sm">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">15</div>
                    <div className="text-white/80 text-sm">Countries Served</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">24/7</div>
                    <div className="text-white/80 text-sm">Support Available</div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Advisory Section */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </>
  );
}