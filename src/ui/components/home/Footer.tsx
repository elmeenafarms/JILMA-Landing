"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "~/ui/primitives/button";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { X } from "lucide-react";

// Privacy Policy Modal Component
function PrivacyPolicyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">El-Meena Farms Data Privacy Policy</h2>
              <p className="text-sm text-gray-500">Last Updated: January 2026</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[70vh]">
            <div className="prose prose-lg max-w-none">
              <p className="mb-6">
                El-Meena Farms Ltd ("El-Meena", "we", "our", or "us") is a technology-, research-, and innovation-driven agribusiness company committed to protecting the privacy and personal data of users, partners, producers, buyers, and visitors to our website and digital platforms. This Privacy Policy explains how we collect, use, store, share, and protect personal data in compliance with the Nigeria Data Protection Act (NDPA) 2023 and applicable regulations.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">1. Scope of This Policy</h3>
              <p className="mb-4">
                This Privacy Policy applies to:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Visitors to the El-Meena website</li>
                <li>Users of El-Meena digital platforms and tools</li>
                <li>Producers, clusters, SPVs, partners, buyers, and service providers interacting with El-Meena</li>
                <li>Any personal data processed by El-Meena in the course of its operations</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">2. Legal Basis for Processing Personal Data</h3>
              <p className="mb-4">
                We process personal data based on one or more of the following lawful grounds under the NDPA:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Consent provided by the data subject</li>
                <li>Performance of a contract or pre-contractual steps</li>
                <li>Compliance with legal or regulatory obligations</li>
                <li>Legitimate business interests, provided such interests do not override fundamental rights</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">3. Types of Personal Data We Collect</h3>
              <p className="mb-4">
                Depending on your interaction with us, we may collect:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Identification data: name, organisation, role, contact details</li>
                <li>Business data: company name, registration details, transactional information</li>
                <li>Platform data: login credentials, user activity, audit logs</li>
                <li>Technical data: IP address, browser type, device information, cookies</li>
                <li>Compliance data: documentation required for quality, traceability, or export processes</li>
              </ul>
              <p className="mb-6">We do not knowingly collect personal data from minors.</p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">4. How We Use Personal Data</h3>
              <p className="mb-4">
                Personal data collected by El-Meena may be used to:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Provide access to our website, platforms, and services</li>
                <li>Enable onboarding, certification, and marketplace participation</li>
                <li>Facilitate communication, support, and advisory services</li>
                <li>Improve platform functionality and user experience</li>
                <li>Meet regulatory, compliance, and audit requirements</li>
                <li>Protect platform integrity, security, and trust</li>
              </ul>

              <h3 className="text-xl font-bold text-gray-900 mb-3">5. Data Sharing & Disclosure</h3>
              <p className="mb-4">We do not sell personal data.</p>
              <p className="mb-4">
                We may share data only where necessary with:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Service providers and technology partners supporting our operations</li>
                <li>Financial institutions and logistics partners for transaction facilitation</li>
                <li>Regulatory authorities where legally required</li>
                <li>State-level SPVs and approved ecosystem partners, strictly for operational purposes</li>
              </ul>
              <p className="mb-6">All third-party data processors are required to comply with data protection obligations.</p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">6. Data Security & Protection Measures</h3>
              <p className="mb-4">
                El-Meena implements appropriate technical and organisational safeguards, including:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Access controls and role-based permissions</li>
                <li>Secure data storage and encryption where applicable</li>
                <li>Monitoring, audit logs, and system security protocols</li>
                <li>Staff awareness and confidentiality obligations</li>
              </ul>
              <p className="mb-6">
                We continuously review our security practices to protect against unauthorised access, loss, or misuse.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">7. Data Retention</h3>
              <p className="mb-4">
                Personal data is retained only for as long as necessary to:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Fulfil the purpose for which it was collected</li>
                <li>Meet legal, regulatory, or contractual obligations</li>
              </ul>
              <p className="mb-6">When data is no longer required, it is securely deleted or anonymised.</p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">8. Rights of Data Subjects</h3>
              <p className="mb-4">
                Under the Nigeria Data Protection Act, you have the right to:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Access your personal data</li>
                <li>Request correction or update of inaccurate data</li>
                <li>Withdraw consent where processing is based on consent</li>
                <li>Request deletion of data where legally permissible</li>
                <li>Object to or restrict certain processing activities</li>
                <li>Lodge a complaint with the Nigeria Data Protection Commission (NDPC)</li>
              </ul>
              <p className="mb-6">Requests may be made using the contact details below.</p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">9. Cookies & Tracking Technologies</h3>
              <p className="mb-6">
                Our website may use cookies and similar technologies to:
              </p>
              <ul className="list-disc pl-5 mb-6 space-y-2">
                <li>Improve site functionality</li>
                <li>Analyse usage patterns</li>
                <li>Enhance user experience</li>
              </ul>
              <p className="mb-6">You may manage or disable cookies through your browser settings.</p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">10. International Data Transfers</h3>
              <p className="mb-6">
                Where personal data is transferred outside Nigeria, El-Meena ensures that appropriate safeguards are in place in accordance with NDPA requirements.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">11. Updates to This Policy</h3>
              <p className="mb-6">
                We may update this Privacy Policy periodically to reflect legal, regulatory, or operational changes. Updates will be published on our website with the revised date.
              </p>

              <h3 className="text-xl font-bold text-gray-900 mb-3">12. Contact Information</h3>
              <p className="mb-4">
                For privacy-related enquiries, requests, or complaints, please contact:
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="font-semibold">Data Protection Officer (DPO)</p>
                <p>El-Meena Farms Ltd</p>
                <p>No. 2 Babangida Aliyu Street, Asokoro,</p>
                <p>Dutse, Jigawa State, Nigeria</p>
                <p>Email: dpo@elmeenafamrs.com</p>
              </div>
              <p className="mb-6">
                You also have the right to lodge a complaint with the Nigeria Data Protection Commission (NDPC) if you believe your data protection rights have been violated.
              </p>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Closing Statement</h3>
                <p className="text-lg">
                  El-Meena is committed to responsible data stewardship and to building trust across its digital, agricultural, and market ecosystems.
                </p>
              </div>
            </div>
          </div>
          
          {/* Footer */}
          <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4">
            <div className="flex justify-end">
              <Button
                onClick={onClose}
                className="bg-[#39b54a] hover:bg-[#2f9c3e] text-white"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Footer Component
export default function Footer() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Logo & Description */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Link href="/">
                  <img 
                    src="/uploads/logos/elmeena.svg" 
                    alt="El-Meena Farms Logo"
                    className="h-10 w-auto sm:h-12 md:h-14"
                  />
                </Link>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
               El-Meena innovates forage production to improve livestock health and feed security, support economic growth, enhance human nutrition, and promote peaceful coexistence between farmers and herders.
              </p>
              <div className="flex gap-4">
                <Button variant="ghost" size="icon" className="bg-gray-800/50 hover:bg-gray-700 text-white">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </Button>
                <Button variant="ghost" size="icon" className="bg-gray-800/50 hover:bg-gray-700 text-white">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.213c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </Button>
                <Button variant="ghost" size="icon" className="bg-gray-800/50 hover:bg-gray-700 text-white">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Our Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('platform')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Platform
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Marketplace
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('innovation')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Innovation
                  </button>
                </li>
              </ul>
            </div>

            {/* What We Do */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">What We Do</h3>
              <ul className="space-y-2">
                <li>
                  <button 
                    onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Platform Orchestration
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('quality')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Quality Assurance
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('marketplace')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Market Access
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('advisory')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Advisory Services
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => document.getElementById('innovation')?.scrollIntoView({ behavior: 'smooth' })}
                    className="hover:text-[#8cc63f] transition-colors cursor-pointer text-left"
                  >
                    Innovation & R&D
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Contact Info</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-[#8cc63f] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-400 text-sm">
                   103 New Gra Hadejia, Off Salisu Zakar Street Hadejia,<br />
                   Hadejia, Jigawa State.
                   <br />
                   6 King A J Turner Crescent, Wuye
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-[#8cc63f] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <Button 
                    variant="ghost" 
                    className="hover:text-[#8cc63f] p-0 h-auto text-left text-gray-400 text-sm font-normal"
                    onClick={() => setIsJoinModalOpen(true)}
                  >
                    Phone : 07073161552
                    <br />
                    Email : info@elmeena.com
                  </Button>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="h-5 w-5 text-[#8cc63f] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-400 text-sm">
                    Mon - Fri: 8:00 AM - 6:00 PM<br />
                    Sat: 9:00 AM - 2:00 PM<br />
                    Sunday: Closed
                  </span>
                </li>
              </ul>
              
              <Button 
                className="w-full mt-4 bg-[#39b54a] hover:bg-[#2f9c3e] text-white"
                onClick={() => setIsJoinModalOpen(true)}
              >
                Get In Touch
              </Button>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} El-Meena Farms Ltd. All rights reserved. 
              Empowering premium alfalfa production through technology, research, and innovation.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-gray-500">
              <button 
                onClick={() => setIsPrivacyModalOpen(true)}
                className="hover:text-[#8cc63f] transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => setIsPrivacyModalOpen(true)}
                className="hover:text-[#8cc63f] transition-colors cursor-pointer"
              >
                Accessibility
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Join Us Modal for Footer */}
      <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal 
        isOpen={isPrivacyModalOpen} 
        onClose={() => setIsPrivacyModalOpen(false)} 
      />
    </>
  );
}