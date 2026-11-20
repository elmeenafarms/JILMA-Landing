"use client";

import { useState } from "react";
import { 
  Cpu,
  Layers,
  Database,
  CheckCircle,
  Package,
  ShoppingCart,
  FileCheck,
  BarChart3,
  Shield,
  Zap,
  Settings,
  Globe,
  Sparkles,
  ArrowRight
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card"; 

// Platform Section
export default function PlatformSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

const capabilities = [
  {
    title: "Producer, Cluster & SPV Onboarding",
    description: "Digital onboarding for producers, clusters, and SPVs to enter certified forage systems and structured markets while retaining local ownership.",
    icon: <CheckCircle className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "National Production Registry",
    description: "Trusted registry for certified production visibility, coordination, and access to structured markets through the El-Meena platform.",
    icon: <Database className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Quality Certification Engine",
    description: "Export-grade quality frameworks with clear grading and certification to build market confidence and credibility.",
    icon: <FileCheck className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Aggregation Intelligence",
    description: "Supply coordination tools combining volumes across producers for reliable aggregation and market readiness.",
    icon: <Package className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Certified Alfalfa Marketplace",
    description: "Certified marketplace connecting quality-assured supply to domestic and international buyers with transparent trade.",
    icon: <ShoppingCart className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Trade Execution Workflows",
    description: "End-to-end workflows for contracting, allocation, documentation, and settlement to reduce friction and uncertainty.",
    icon: <Settings className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Export Traceability",
    description: "End-to-end traceability linking production, certification, and shipment for compliance and market access.",
    icon: <Globe className="h-6 w-6 text-[#39b54a]" />
  },
  {
    title: "Market Intelligence Dashboards",
    description: "Market insights and performance data supporting planning, decision-making, and growth for all stakeholders.",
    icon: <BarChart3 className="h-6 w-6 text-[#39b54a]" />
  }
];

  const designPrinciples = [
    {
      principle: "Data captured once, leveraged across the ecosystem",
      description: "Production, quality, and logistics data are captured at source and securely reused across workflows—reducing duplication, errors, and administrative burden for producers, SPVs, and partners.",
      icon: <Zap className="h-5 w-5 text-[#39b54a]" />
    },
    {
      principle: "Modular, scalable, interoperable",
      description: "Designed as a flexible, modular platform that grows with partners and integrates seamlessly with existing systems, technologies, and public–private infrastructure.",
      icon: <Layers className="h-5 w-5 text-[#39b54a]" />
    },
    {
      principle: "Secure, compliant, and audit-ready",
      description: "Enterprise-grade security and compliance frameworks support transparency, traceability, and confidence—meeting buyer, regulator, and financier expectations without burdening producers.",
      icon: <Shield className="h-5 w-5 text-[#39b54a]" />
    },
    {
      principle: "Built for national and multi-state expansion",
      description: "Architected to scale across regions and countries",
      icon: <Cpu className="h-5 w-5 text-[#39b54a]" />
    }
  ];

  return (
    <>
      <section id="platform" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#39b54a]/5">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              Digital Infrastructure
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            El-Meena  <span className="text-[#39b54a]">Platform</span>
            </h2>
            <div className="max-w-3xl mx-auto">
  <p className="text-xl font-bold text-gray-700 mb-4">
    The Intelligence and Coordination Backbone for Africa's Forage Ecosystem.
  </p>
  <p className="text-xl text-gray-600">
    The Platform is the technology, data, and standards backbone that connects producers, clusters, and State SPVs to sustainable domestic, regional, and global markets, coordinating production, processing, quality, market access, and stakeholder interactions across the forage value chain in Nigeria and Africa.
  </p>
</div>
          </div>

          {/* Platform Overview */}
          <div className="mb-16">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#efe1d1]/50 shadow-sm">
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Platform Overview
                  </h3>
                  <p className="text-gray-600 mb-6">
                    The El-Meena Platform serves as the central coordination layer for Africa’s alfalfa ecosystem, standardising quality, enabling aggregation, and supporting structured market access through a unified digital infrastructure.
It supports public–private collaboration by enabling State SPVs with technology, data, standards, and operational expertise while maintaining a single source of truth across the value chain.

                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#39b54a]/10">
                      <Cpu className="h-6 w-6 text-[#39b54a]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Real-Time Coordination</h4>
                      <p className="text-sm text-gray-600">
                        Live monitoring and orchestration across production, processing, quality assurance, aggregation, and market allocation, ensuring transparency, consistency, and timely execution.

                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#efe1d1]/20 to-[#39b54a]/10 rounded-xl p-6 border border-[#efe1d1]/50">
                  <h4 className="font-bold text-gray-900 mb-3">Platform Impact</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Reduced coordination and transaction inefficiencies</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Improved quality, consistency and dispute reduction</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Enhanced transparency across supply and market allocation</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Faster execution of certified domestic and export supply
</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Core Platform Capabilities */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Core <span className="text-[#39b54a]">Platform Capabilities</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive digital tools powering every stage of the alfalfa value chain
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {capabilities.map((capability, index) => (
                <Card 
                  key={index} 
                  className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="pb-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                      {capability.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {capability.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-sm leading-relaxed">
                      {capability.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Design Principles */}
          <div className="bg-gradient-to-r from-[#efe1d1]/20 to-[#39b54a]/5 rounded-2xl p-8 md:p-12 border border-[#efe1d1]/50">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  Platform <span className="text-[#39b54a]">Design Principles</span>
                </h3>
                <p className="text-lg text-gray-600">
                  Built on foundational principles that enable scale, trust, and long-term sustainability across the alfalfa value chain
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {designPrinciples.map((principle, index) => (
                  <div 
                    key={index}
                    className="bg-white rounded-xl p-6 border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-lg bg-[#efe1d1]/30">
                        {principle.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">
                          {principle.principle}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="text-center mt-12 pt-8 border-t border-[#efe1d1]/30">
                <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                  Ready to experience the future of alfalfa trade? Join our platform today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="bg-[#39b54a] hover:bg-[#2f9c3e] px-8 h-12 text-base font-semibold"
                    //onClick={() => setIsJoinModalOpen(true)}
                  >
                    Request Platform Demo (Comming Soon) <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  {/* <Button 
                    variant="outline"
                    className="border-[#8cc63f]/50 text-[#39b54a] hover:bg-[#efe1d1]/20 px-8 h-12"
                  >
                    View Platform Demo (Comming Soon) 
                  </Button> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Platform Section */}
      {/* <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      /> */}
    </>
  );
}