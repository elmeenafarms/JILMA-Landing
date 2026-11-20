"use client";

import { useState } from "react";
import { 
  Cpu,
  Satellite,
  Brain,
  Target,
  FlaskConical,
  Zap,
  Sparkles,
  ArrowRight,
  BarChart3,
  Globe,
  Cloud,
  Database,
  Rocket,
  Shield
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card"; 

// Innovation Section
export default function InnovationSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const innovationAreas = [

    {
      title: "Ecosystem Onboarding & Enablement ",
      description: "Digital systems designed to attract, onboard, and support producers, clusters, and SPVs—lowering entry barriers while accelerating readiness for quality, scale, and market participation.",
      icon: <Cpu className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Simple, guided digital registration and profiling", "Structured onboarding aligned to export and domestic market pathways", "Readiness diagnostics covering quality, capacity, and compliance gaps", "Embedded access to advisory support, tools, and learning resources"]
    },
    {
      title: "Digital Agriculture Systems",
      description: "Integrated digital infrastructure that supports efficient, data-informed forage production, helping producers improve yields, consistency, and operational control without complexity.",
      icon: <Cpu className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Farm-level data capture across production cycles", "Visibility into crop performance, inputs, and outputs", "Seamless integration with quality, advisory, and market systems", "Mobile-first tools designed for practical, field-level use"]
    },
    {
      title: "GIS, IoT & Remote Sensing",
      description: "Spatial and environmental intelligence that supports smarter water use, crop health monitoring, and production traceability across diverse growing conditions.",
      icon: <Satellite className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Real-time visibility into field conditions", "Early detection of stress, variability, and risk", "Precision irrigation and resource optimisation", "Location-linked traceability for quality and compliance"]
    },
    {
      title: "AI-Driven Analytics",
      description: "Predictive and decision-support analytics that translate production and market data into actionable insights.",
      icon: <Brain className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Yield and supply forecasting", "Quality and risk optimisation", "Demand and pricing intelligence", "Scenario planning for production and offtake"]
    },
    {
      title: "Precision Forage Protocols",
      description: "Standardised, data-informed production and processing protocols designed to maximise yield, quality, and consistency.",
      icon: <Target className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Optimised irrigation and fertilisation scheduling", "Timing guidance for harvest and processing", "Reduced quality variability across producers", "Alignment with export and domestic specifications"]
    },
    {
      title: "Research Partnerships",
      description: "Collaborative research platforms linking producers, industry, and academia to advance forage systems suited to African climates and markets.",
      icon: <FlaskConical className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Applied research in genetics, agronomy, and climate resilience", "Validation of production and quality innovations", "Knowledge transfer into practical field adoption", "Long-term system improvement"]
    },
    {
      title: "Patent & IP Development",
      description: "Protection and commercialisation of proprietary technologies, protocols, and systems developed within the El-Meena ecosystem.",
      icon: <Shield className="h-6 w-6 text-[#39b54a]" />,
      technologies: ["Ownership of differentiated production and platform innovations", "Licensing and partnership opportunities", "Long-term competitive advantage", "Value creation beyond commodity trade"]
    }
  ];

  const innovationImpact = [
    {
      metric: "30-50%",
      title: "Productivity & Yield Performance",
      description: "Through precision agriculture and data-driven insights",
      icon: <BarChart3 className="h-5 w-5 text-[#39b54a]" />
    },
    {
      metric: "40%",
      title: "Water Efficiency & Resource Optimisation",
      description: "Enabled through optimized irrigation design, scheduling intelligence, and field-level monitoring.",
      icon: <Zap className="h-5 w-5 text-[#39b54a]" />
    },
    {
      metric: "25-35%",
      title: "Cost Efficiency & Operational Performance",
      description: "Resulting from mechanisation optimisation, reduced input waste, and digital workflow automation.",
      icon: <Cloud className="h-5 w-5 text-[#39b54a]" />
    },
    {
      metric: "70%",
      title: "Forecasting & Decision Intelligence",
      description: "Supporting better yield forecasting, quality planning, and market-aligned production decisions through AI-assisted analytics",
      icon: <Brain className="h-5 w-5 text-[#39b54a]" />
    }
  ];

  return (
    <>
      <section id="innovation" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#39b54a]/5">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              Leading African Agritech Innovation
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pioneering    <span className="text-[#39b54a]">Forage Innovation</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              El-Meena leads Africa's forage innovation agenda through cutting-edge technology, 
              research partnerships, and precision agriculture solutions
            </p>
          </div>

          {/* Innovation Leadership */}


{/*           
          <div className="mb-20">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#efe1d1]/50 shadow-sm">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-[#39b54a]/10">
                      <Rocket className="h-8 w-8 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                       Innovation Roadmap
                      </h3>
                      <p className="text-gray-600 mb-6">
                       
                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <Globe className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Producer Registration & Smart Onboarding
</h4>
                            <p className="text-sm text-gray-600">TA structured, technology-enabled entry pathway that helps producers, SPVs, and aggregators join the El-Meena ecosystem with clarity, readiness, and support.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Database className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Digital Platform Deployment</h4>
                            <p className="text-sm text-gray-600">Core infrastructure enabling data capture, quality visibility, aggregation intelligence, and seamless connectivity to domestic and global markets.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Advanced Analytics & AI Enablement</h4>
                            <p className="text-sm text-gray-600">Predictive insights to support yield forecasting, quality optimisation, demand planning, and pricing intelligence.</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <FlaskConical className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">IoT & Precision Monitoring
</h4>
                            <p className="text-sm text-gray-600">Field-level sensing and automation to improve irrigation efficiency, crop health monitoring, and end-to-end production traceability.
</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#efe1d1]/20 to-[#39b54a]/10 rounded-xl p-6 border border-[#efe1d1]/50">
                  <h4 className="font-bold text-gray-900 mb-3">Innovation Timeline</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-8 w-8 rounded-full bg-[#39b54a]/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#39b54a]">1</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Digital Platform Launch</div>
                        <div className="text-xs text-gray-600">(Coming Soon)</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-8 w-8 rounded-full bg-[#39b54a]/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#39b54a]">2</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">AI Integration</div>
                        <div className="text-xs text-gray-600">(Coming Soon)</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-8 w-8 rounded-full bg-[#39b54a]/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#39b54a]">3</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">IoT Deployment</div>
                        <div className="text-xs text-gray-600">(Coming Soon)</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-8 w-8 rounded-full bg-[#39b54a]/20 flex items-center justify-center">
                        <span className="text-xs font-bold text-[#39b54a]">4</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Research Hub</div>
                        <div className="text-xs text-gray-600">(Coming Soon)</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          {/* Innovation Areas */}
          <div className="mb-20">
            {/* <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Innovation <span className="text-[#39b54a]">Focus Areas</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive innovation portfolio driving the future of African forage production
              </p>
            </div> */}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {innovationAreas.map((area, index) => (
                <Card 
                  key={index} 
                  className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="pb-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                      {area.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {area.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 text-sm leading-relaxed mt-2">
                      {area.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4 border-t border-[#efe1d1]/30">
                    <h4 className="font-bold text-gray-900 text-sm mb-3">Key Technologies</h4>
                    <div className="space-y-2">
                      {area.technologies.map((tech, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="h-1.5 w-1.5 rounded-full bg-[#39b54a]"></div>
                          <span className="text-xs text-gray-700">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Innovation Impact */}
        

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#39b54a] to-[#2f9c3e] rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Join Africa's Forage Innovation Revolution (Comin Soon)
              </h3>
              <p className="text-white/90 mb-8 text-lg">
                Partner with us to develop and deploy cutting-edge technologies transforming alfalfa production across the continent
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-[#39b54a] hover:bg-gray-100 px-8 h-12 text-base font-semibold"
                  onClick={() => setIsJoinModalOpen(true)}
                >
                  Explore Innovation Partnerships (Coming Soon) <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 h-12"
                >
                  Download Innovation White Paper (Coming Soon)
                </Button>
              </div>
              
              {/* <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">15+</div>
                    <div className="text-white/80 text-sm">Research Partners</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">5+</div>
                    <div className="text-white/80 text-sm">Patents Filed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">10+</div>
                    <div className="text-white/80 text-sm">Technology Pilots</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">3</div>
                    <div className="text-white/80 text-sm">Continents</div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Innovation Section */}
      {/* <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      /> */}
    </>
  );
}