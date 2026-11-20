"use client";

import { useState } from "react";
import { 
  Award,
  Shield,
  FileCheck,
  Eye,
  Target,
  CheckCircle,
  AlertTriangle,
  BarChart,
  Sparkles,
  ArrowRight,
  Database,
  Fingerprint,
  Gauge,
  Leaf
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card"; 

// Quality Section
export default function QualitySection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const qualityGuarantees = [
    {
      title: "Moisture Control",
      description: "Maintain optimal 12-18% moisture levels for export-grade alfalfa",
      icon: <Gauge className="h-6 w-6 text-[#39b54a]" />,
      standard: "≤ 18% moisture content",
      
      tool: "Digital moisture meters and standardised drying protocols"
    },
    {
      title: "Crude Protein (CP%)",
      description: "Support high nutritional value that meets international buyer and livestock feed requirements.",
      icon: <BarChart className="h-6 w-6 text-[#39b54a]" />,
      standard: "Benchmark: ≥ 18% crude protein",
      tool: "Laboratory testing and batch-level sampling"
    },
    {
      title: "Density & Purity",
      description: "Ensure consistent bale integrity and cleanliness across all shipments.",
      icon: <Target className="h-6 w-6 text-[#39b54a]" />,
      standard: "≥ 180 kg/m³ density, 99% purity",
      tool: " Density sensors, visual inspection, and handling protocols"
    },
    {
      title: "Lot-Level Traceability",
      description: "Provide full transparency from production to final delivery.",
      icon: <Fingerprint className="h-6 w-6 text-[#39b54a]" />,
      standard: "Platform-enabled tracking and secure data records",
      tool: "Blockchain tracking system"
    }
  ];

  const certificationStages = [
    {
      stage: "Pre-Sale Certification",
      description: "Quality verification before market listing.",
      icon: <FileCheck className="h-5 w-5 text-[#39b54a]" />,
      checks: ["Moisture testing", "Protein analysis", "Visual inspection", "Density measurement"]
    },
    {
      stage: "Pre-Export Certification",
      description: "Final validation prior to international shipment.",
      icon: <CheckCircle className="h-5 w-5 text-[#39b54a]" />,
      checks: ["Export compliance checks", "Phytosanitary requirements", "Container loading verification", "Documentation readiness"]
    },
    // {
    //   stage: "Governance-Backed Assurance",
    //   description: "Institutional oversight and compliance monitoring",
    //   icon: <Shield className="h-5 w-5 text-[#39b54a]" />,
    //   checks: ["Regular audits", "Compliance reporting", "Stakeholder validation", "Continuous monitoring"]
    // }
  ];

  return (
    <>
      <section id="quality" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#8cc63f]/5">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              Export-Grade Standards
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
           Quality  <span className="text-[#39b54a]">Assurance, Standards and Certification</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
             Trusted quality systems that enable export readiness and buyer confidence

            </p>
          </div>

          {/* Quality Philosophy */}
          <div className="mb-20">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#efe1d1]/50 shadow-sm">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-[#39b54a]/10">
                      <Award className="h-8 w-8 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Our Quality Philosophy
                      </h3>
                      <p className="text-gray-600 mb-6">
                      Quality Assurance, Standards and Certification
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#efe1d1]/50">
                          <Eye className="h-5 w-5 text-[#39b54a]" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">Execution Partners</h4>
                          <p className="text-sm text-gray-600">
                            Quality at El-Meena is not enforced through exclusion but achieved through enablement, transparency, and shared accountability.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#efe1d1]/20 to-[#39b54a]/10 rounded-xl p-6 border border-[#efe1d1]/50">
                  <h4 className="font-bold text-gray-900 mb-3">Quality Impact</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Consistent acceptance by international buyers</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Strong buyer confidence and repeat offtake</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Premium pricing enabled by reliability and traceability</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Quality systems aligned with ISO 9001 principles</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* What We Guarantee */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                What We <span className="text-[#39b54a]">Guarantee</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Clear, transparent quality parameters that support export readiness and buyer confidence.
                El-Meena enables consistent, export-grade alfalfa by aligning production, processing, and logistics to clearly defined quality benchmarks—supported by digital tools, certified partners, and traceable workflows.

              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {qualityGuarantees.map((guarantee, index) => (
                <Card 
                  key={index} 
                  className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="pb-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30 mb-4">
                      {guarantee.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {guarantee.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-gray-600 text-sm leading-relaxed mb-4">
                      {guarantee.description}
                    </CardDescription>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-gray-700">Standard:</span>
                        <span className="text-[#39b54a] font-semibold">{guarantee.standard}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-gray-700">Tool:</span>
                        <span className="text-gray-600">{guarantee.tool}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certification Process */}
          <div className="mb-20">
            <div className="bg-gradient-to-r from-[#efe1d1]/20 to-[#39b54a]/5 rounded-2xl p-8 md:p-12 border border-[#efe1d1]/50">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Certification <span className="text-[#39b54a]">Process</span>
                  </h3>
                  <p className="text-lg text-gray-600">
                    Multi-stage verification ensuring quality at every step of the journey
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  {certificationStages.map((stage, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-xl p-6 border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#efe1d1]/30">
                          {stage.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{stage.stage}</h4>
                          <p className="text-sm text-gray-600">{stage.description}</p>
                        </div>
                      </div>
                      <ul className="space-y-2">
                        {stage.checks.map((check, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#39b54a]"></div>
                            <span className="text-gray-700">{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Quality Assurance Note */}
                {/* <div className="mt-12 pt-8 border-t border-[#efe1d1]/30">
                  <div className="bg-white rounded-xl p-6 border border-[#39b54a]/20">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#efe1d1]/30">
                        <Leaf className="h-6 w-6 text-[#39b54a]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">
                          Our Governance Model
                        </h4>
                        <p className="text-gray-600">
                          El-Meena establishes standards and certifies compliance. Execution of quality 
                          control processes is handled by State SPVs and certified partner operators, 
                          with El-Meena providing oversight, verification, and final certification 
                          authority. This separation ensures objectivity and maintains the highest 
                          standards across the ecosystem.
                        </p>
                      </div>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          {/* <div className="bg-gradient-to-r from-[#39b54a] to-[#2f9c3e] rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Experience Export-Grade Quality Assurance
              </h3>
              <p className="text-white/90 mb-8 text-lg">
                Join the only platform guaranteeing international quality standards for Nigerian alfalfa
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-[#39b54a] hover:bg-gray-100 px-8 h-12 text-base font-semibold"
                  onClick={() => setIsJoinModalOpen(true)}
                >
                  Access Quality Certification <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 h-12"
                >
                  Download Quality Standards
                </Button>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">100%</div>
                    <div className="text-white/80 text-sm">Export Compliance</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">2,500+</div>
                    <div className="text-white/80 text-sm">Lots Certified</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">0</div>
                    <div className="text-white/80 text-sm">Quality Rejections</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">15+</div>
                    <div className="text-white/80 text-sm">Quality Parameters</div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}
        </div>
      </section>

      {/* Join Us Modal for Quality Section */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </>
  );
}