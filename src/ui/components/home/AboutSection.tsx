"use client";

import { useState } from "react";
import { 
  Leaf, 
  Check, 
  ArrowRight,
  Target,
  Eye,
  Compass,
  TrendingUp,
  Users,
  Shield,
  Award,
  Lightbulb,
  Hammer
} from "lucide-react";
import Image from "next/image";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card } from "~/ui/primitives/card"; 
import { cn } from "~/lib/cn";

// About Section
export default function AboutSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const coreValues = [
    {
      icon: Target,
      title: "Operational Excellence",
      description: "Deliver projects with adequate planning, design, technical depth, precision, discipline, and efficiency, consistently meeting quality, cost, and time benchmarks at scale."
    },
    {
      icon: Users,
      title: "Ecosystem Partnership",
      description: "Build value through collaboration, integrating farmers, governments, financiers, technology providers, OEMs, and buyers into a trusted, high-performing ecosystem."
    },
    {
      icon: Shield,
      title: "Standards & Trust",
      description: "Operate to international standards, certifications, and transparent governance, earning long-term confidence from clients, regulators, lenders, buyers and global markets."
    },
    {
      icon: TrendingUp,
      title: "Market Leadership",
      description: "Create and shape forage markets by aligning production with local and global demand, securing offtake, and positioning Nigeria and Africa as a reliable export origin."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Drive continuous improvement through applied research, data-driven learning, adaptive technologies, and scalable operating models."
    }
  ];

  const culturePoints = [
    {
      title: "Builder's Mindset",
      icon: Hammer,
      points: [
        "Think long-term, build systems (not shortcuts)",
        "Take ownership from concept to execution",
        "Bias for action with discipline",
        "Solve root problems, not symptoms",
        "Build scalable platforms that enable others to grow"
      ]
    },
    {
      title: "Standards-Driven",
      icon: Award,
      points: [
        "Quality, compliance, and certification are non-negotiable",
        "Global standards as the default",
        "Discipline over convenience",
        "Trust is earned through consistency and verification"
      ]
    },
    {
      title: "Accountability",
      icon: Shield,
      points: [
        "Honour commitments, own outcomes, and deliver transparently",
        "Clear ownership and responsibility",
        "Measurable targets and data-backed reporting",
        "Performance accountability across teams and partners"
      ]
    },
    {
      title: "Professionalism",
      icon: Users,
      points: [
        "Operate with competence, respect, and excellence across borders",
        "Strong governance and clear decision rights",
        "Defined roles and boundaries",
        "International business conduct and ethics",
        "Explicitly differentiates from informal or politicised operating cultures"
      ]
    },
    {
      title: "Shared Growth",
      icon: TrendingUp,
      points: [
        "Enable clients, partners, and ecosystems to grow—and grow together",
        "Client success equals our success",
        "Win-win partnerships",
        "Long-term value creation across the value chain"
      ]
    },
    {
      title: "Learning & Adaptation",
      icon: Lightbulb,
      points: [
        "Continuously improve through research, feedback, and adaptive innovation",
        "Research-led decision-making",
        "Continuous improvement mindset",
        "Adaptive innovation in response to markets, climate, and technology"
      ]
    }
  ];

  return (
    <>
      <section id="about" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#efe1d1]/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content - Vision & Mission */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
                <Leaf className="h-4 w-4" />
                About El-Meena Farms
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our <span className="text-[#39b54a]">Purpose</span>
              </h2>
              
              <p className="text-lg text-gray-600 mb-8">
                El-Meena innovates forage production to improve livestock health and feed security, support economic growth, enhance human nutrition, and promote peaceful coexistence between farmers and herders. By strengthening reliable forage supply, we help build healthier livestock systems, more resilient rural economies, and sustainable agricultural communities.
              </p>

              {/* Vision Card */}
              <Card className="mb-6 border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30">
                      <Eye className="h-6 w-6 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Vision</h3>
                      <p className="text-gray-600">
                        To build Africa's most trusted, technology-enabled forage ecosystem, connecting certified producers to sustainable domestic and global markets.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Mission Card */}
              <Card className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 mb-8">
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30">
                      <Compass className="h-6 w-6 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">Mission</h3>
                      <p className="text-gray-600">
                        Enabling optimal domestic and export-grade alfalfa supply through partnerships, technology, and standards.
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              <Button 
                className="w-full mt-8 bg-[#39b54a] hover:bg-[#2f9c3e] h-12 text-base font-semibold"
                onClick={() => setIsJoinModalOpen(true)}
              >
                Join Our Ecosystem (Coming Soon) <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Right Content - Background Image with Core Values */}
            <div className="relative h-full min-h-[600px] rounded-2xl overflow-hidden shadow-xl">
              {/* Background Image with Transparency */}
              <div className="absolute inset-0">
                <Image
                  src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Modern agriculture technology and alfalfa farming"
                  fill
                  className="object-cover opacity-20"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-white/60 backdrop-blur-sm" />
              </div>
              
              {/* Content Container */}
              <div className="relative h-full p-8">
                {/* Core Values Section */}
                <div className="mb-12">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#39b54a]/10 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
                    <Award className="h-4 w-4" />
                    Our Core Values
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">
                    The Principles That <span className="text-[#39b54a]">Guide Us</span>
                  </h3>
                  
                  <div className="space-y-6">
                    {coreValues.map((value, index) => (
                      <div key={index} className="flex items-start gap-4 group">
                        <div className="flex-shrink-0 flex h-10 w-10 items-center justify-center rounded-lg bg-[#39b54a]/10 group-hover:bg-[#39b54a]/20 transition-colors duration-300">
                          <value.icon className="h-5 w-5 text-[#39b54a]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-lg mb-1">
                            {value.title}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Our Culture Section */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-gray-700 mb-4">
                    <Users className="h-4 w-4" />
                    Our Culture
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-8">
                    How We <span className="text-[#39b54a]">Work Together</span>
                  </h3>
                  
                  <div className="space-y-6">
                    {culturePoints.map((culture, index) => (
                      <div key={index} className="group">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="flex-shrink-0 flex h-8 w-8 items-center justify-center rounded-lg bg-[#efe1d1]/50 group-hover:bg-[#39b54a]/10 transition-colors duration-300">
                            <culture.icon className="h-4 w-4 text-gray-700 group-hover:text-[#39b54a]" />
                          </div>
                          <h4 className="font-bold text-gray-900">
                            {culture.title}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Functions - Moved to bottom for better flow */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
           El-Meena 
        <span className="text-[#39b54a]"> Core Services</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Strategic roles that define our unique position in the alfalfa value chain
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                    <Target className="h-6 w-6 text-[#39b54a]" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Technical & Investment Advisory Services</h4>
                  <p className="text-gray-600 text-sm">
                    Providing end-to-end agronomic, technical, and investment advisory support to enable bankable projects, optimise operations, and attract structured capital across the forage value chain in Nigeria and the continent.

                  </p>
                </div>
              </Card>

              <Card className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                    <Compass className="h-6 w-6 text-[#39b54a]" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Forage Market and Digital Marketplace</h4>
                  <p className="text-gray-600 text-sm">
                    Creating awareness and demand for alfalfa across Nigeria’s livestock industry by educating producers and buyers on its value, productivity, and economic impact, while building a structured domestic market and connecting certified supply to local, regional, and global markets through a digital marketplace that enables deal discovery, contract alignment, and reliable demand.

                  </p>
                </div>
              </Card>

              <Card className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                    <Eye className="h-6 w-6 text-[#39b54a]" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Quality Assurance, Standards & Certification</h4>
                  <p className="text-gray-600 text-sm">
                  Listing and ensuring consistent, export-grade forage quality in the digital marketplace through defined standards, certification protocols/frameworks, traceability systems, and compliance oversight across the value chain.

                  </p>
                </div>
              </Card>

              <Card className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg">
                <div className="p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                    <Leaf className="h-6 w-6 text-[#39b54a]" />
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">Research, Development & Innovation</h4>
                  <p className="text-gray-600 text-sm">
                   Driving continuous improvement through applied research, global partnerships, and data-driven innovation, mobilising funding, advancing forage research, and developing new methods to improve production, productivity, and market access for forage across Africa and other developing regions.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for About Section */}
      {/* <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      /> */}
    </>
  );
}