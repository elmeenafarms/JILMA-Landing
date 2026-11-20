"use client";

import { useState } from "react";
import { 
  ShoppingCart,
  Building,
  Globe,
  Users,
  Package,
  FileText,
  CheckCircle,
  CreditCard,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Shield,
  Target,
  BarChart,
  Divide
} from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "~/ui/primitives/card"; 

// Marketplace Section
export default function MarketplaceSection() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  const marketLanes = [
    {
      title: "Domestic & Regional Market",
      description: "Supporting local livestock systems with reliable, quality-assured supply",
      icon: <Building className="h-6 w-6 text-[#39b54a]" />,
      buyers: ["Feed mills", "Dairy & livestock producers"],
      features: ["Flexible lot sizes suited to domestic demand", " Faster fulfillment through local aggregation and logistics", "Regional pricing aligned with quality and availability", "Reliable access to certified forage for consistent livestock feeding"]
    },
    {
      title: "Export Market (GCC & Global)",
      description: "Connecting African alfalfa to international buyers through export-ready supply chains",
      icon: <Globe className="h-6 w-6 text-[#39b54a]" />,
      buyers: ["GCC feedlots", "International traders", "Export-focused buyers"],
      features: ["Large, aggregated volumes coordinated across producers and SPVs", "Contract-based pricing aligned with international benchmarks", "Export-grade specifications and quality certification", "Coordinated international logistics and documentation support"]
    }
  ];

  const transactionInfrastructure = [
    {
      title: "Certified Listings & Aggregation Validation",
      description: "Quality-verified listings supported by aggregation intelligence to help producers and SPVs meet buyer demand with confidence.",
      icon: <CheckCircle className="h-6 w-6 text-[#39b54a]" />,
      benefits: ["Pre-verified quality data", " Aggregated supply visibility", "Market-ready product presentation", "Trusted sourcing for buyers"]
    },
    {
      title: "Contract Workflows",
      description: "Standardised digital workflows that simplify contracting while aligning with regulatory and buyer requirements.",
      icon: <FileText className="h-6 w-6 text-[#39b54a]" />,
      benefits: ["Standardised contract templates", "Electronic signatures", "Automated compliance checks", "Secure document management"]
    },
    {
      title: "Quality Sign-off",
      description: "Independent, pre-shipment quality verification to ensure alignment with agreed specifications before execution.",
      icon: <Shield className="h-6 w-6 text-[#39b54a]" />,
      benefits: ["Pre-shipment verification", "Export compliance alignment", "Buyer assurance mechanisms", "Early dispute prevention"]
    },
    {
      title: "Payment Facilitation",
      description: "Payment infrastructure integrated with approved financial institutions to support safe and efficient settlement.",
      icon: <CreditCard className="h-6 w-6 text-[#39b54a]" />,
      benefits: ["Escrow-supported transactions", "Multi-currency settlement", "Bank and financial-partner integration", "Risk-mitigation mechanisms"]
    }
  ];

  return (
    <>
      <section id="marketplace" className="py-16 md:py-24 bg-gradient-to-b from-white to-[#efe1d1]/10">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <Sparkles className="h-4 w-4" />
              Digital Trading Platform
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Certified <span className="text-[#39b54a]">Alfalfa Marketplace</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
             A quality-gated marketplace connecting certified producers, SPVs, and aggregators with trusted domestic and international buyers

            </p>
          </div>

          {/* Marketplace Overview */}
          <div className="mb-20">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#efe1d1]/50 shadow-sm">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-[#39b54a]/10">
                      <ShoppingCart className="h-8 w-8 text-[#39b54a]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Platform Orchestration
                      </h3>
                      <p className="text-gray-600 mb-6">
                        The El-Meena Platform enables structured, quality-verified trade by providing the digital infrastructure that connects supply with demand. We do not act as a trading counterparty. Instead, we support direct, trust-based engagement between certified producers, SPVs, aggregators, and verified buyers—anchored on quality assurance, transparency, and reliable execution.

                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <TrendingUp className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Transparent Pricing</h4>
                            <p className="text-sm text-gray-600">Market-driven pricing supported by clear quality specifications, aggregation logic, and demand visibility—helping producers and buyers transact with confidence.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Target className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Quality-Gated Access</h4>
                            <p className="text-sm text-gray-600">Only alfalfa that meets defined export-grade specifications is enabled for marketplace engagement, protecting both producer value and buyer expectations.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <BarChart className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Market Intelligence</h4>
                            <p className="text-sm text-gray-600">Real-time insights on demand trends, pricing signals, and volume requirements to support informed production and procurement decisions.
</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Users className="h-5 w-5 text-[#39b54a] mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-bold text-gray-900 mb-1">Verified Network</h4>
                            <p className="text-sm text-gray-600">A pre-screened ecosystem of certified producers, SPVs, aggregators, and vetted domestic and international buyers.
</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-[#efe1d1]/20 to-[#39b54a]/10 rounded-xl p-6 border border-[#efe1d1]/50">
                  <h4 className="font-bold text-gray-900 mb-3">Marketplace Impact</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Faster transaction cycles through digital coordination and pre-verified supply</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Improved producer pricing through aggregation and quality alignment
</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Significant reduction in quality-related disputes
</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Access to a growing network of domestic and international buyers</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-[#39b54a]"></div>
                      <span>Scalable transaction infrastructure supporting large-volume trade
</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Two Market Lanes */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Two <span className="text-[#39b54a]">Market Lanes</span>
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Serving domestic and international demand through structured, quality-aligned market channels
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {marketLanes.map((lane, index) => (
                <Card 
                  key={index} 
                  className="border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-300 hover:shadow-lg"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#efe1d1]/30">
                        {lane.icon}
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold text-gray-900">
                          {lane.title}
                        </CardTitle>
                        <CardDescription className="text-gray-600 mt-1">
                          {lane.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2 text-sm">Primary Buyers</h4>
                        <div className="flex flex-wrap gap-2">
                          {lane.buyers.map((buyer, idx) => (
                            <span 
                              key={idx} 
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#efe1d1]/30 text-xs text-gray-700"
                            >
                              <Users className="h-3 w-3" />
                              {buyer}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2 text-sm">Key Features</h4>
                        <ul className="space-y-2">
                          {lane.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm">
                              <div className="h-1.5 w-1.5 rounded-full bg-[#39b54a]"></div>
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Transaction Infrastructure */}
          <div className="mb-20">
            <div className="bg-gradient-to-r from-[#efe1d1]/20 to-[#39b54a]/5 rounded-2xl p-8 md:p-12 border border-[#efe1d1]/50">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    Transaction <span className="text-[#39b54a]">Infrastructure</span>
                  </h3>
                  <p className="text-lg text-gray-600">
                    Digital infrastructure enabling secure, transparent, and efficient trade execution

                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {transactionInfrastructure.map((infrastructure, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-xl p-6 border border-[#efe1d1]/50 hover:border-[#39b54a]/30 transition-all duration-200"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#efe1d1]/30 mb-4">
                        {infrastructure.icon}
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">
                        {infrastructure.title}
                      </h4>
                      <p className="text-gray-600 text-sm mb-4">
                        {infrastructure.description}
                      </p>
                      <ul className="space-y-1">
                        {infrastructure.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs">
                            <div className="h-1 w-1 rounded-full bg-[#39b54a]"></div>
                            <span className="text-gray-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Platform Role Clarification */}
                <div className="mt-12 pt-8 border-t border-[#efe1d1]/30">
                  <div className="bg-white rounded-xl p-6 border border-[#39b54a]/20">
                    <div className="flex items-center gap-4">
                      <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-[#efe1d1]/30">
                        <Divide className="h-6 w-6 text-[#39b54a]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-2">
                        Our Platform Role: Facilitator, Not Counterparty
                        </h4>
                        <p className="text-gray-600">
                         El-Meena provides the digital infrastructure required to support and complete trade execution. We do not act as the trading counterparty. Our role is to enable direct, trust-based transactions between certified producers, SPVs, aggregators, and verified buyers, supported by quality assurance, contract management, and payment facilitation through approved financial partners.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-[#39b54a] to-[#8cc63f] rounded-2xl p-8 md:p-12">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-white mb-4">
                Join Africa's Premier Alfalfa Marketplace
              </h3>
              <p className="text-white/90 mb-8 text-lg">
                Access verified buyers, secure transactions, and premium pricing for your export-grade alfalfa
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  className="bg-white text-[#39b54a] hover:bg-gray-100 px-8 h-12 text-base font-semibold"
                  //onClick={() => setIsJoinModalOpen(true)}
                >
                  List Your Alfalfa (Coming Soon) <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 h-12"
                >
                  Browse Marketplace (Coming Soon)
                </Button>
                <Button 
                  variant="outline"
                  className="border-white text-white hover:bg-white/10 px-8 h-12"
                >
                  Access as Buyer (Coming Soon)
                </Button>
              </div>
              
              {/* <div className="mt-8 pt-8 border-t border-white/20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">2,500+</div>
                    <div className="text-white/80 text-sm">Certified Producers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">200+</div>
                    <div className="text-white/80 text-sm">Verified Buyers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">₦10B+</div>
                    <div className="text-white/80 text-sm">Annual Volume</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">99.8%</div>
                    <div className="text-white/80 text-sm">Transaction Success</div>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* Join Us Modal for Marketplace Section */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </>
  );
}