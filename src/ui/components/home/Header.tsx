"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown, ArrowRight, CheckCircle } from "lucide-react";
import JoinUsModal from "~/ui/primitives/joinUsModal";
import { Button } from "~/ui/primitives/button"; 
import { cn } from "~/lib/cn"; 

// Header Component
export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState<"farmer" | "processor" | "buyer">("farmer");
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Get header height for offset
      const headerHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleServicesMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setServicesDropdownOpen(true);
  };

  const handleServicesMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 200); // Small delay to allow moving to dropdown
  };

  const handleDropdownMouseEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleDropdownMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 150);
  };

  const tabs = [
    { id: "farmer" as const, label: "Alfalfa Farmer" },
    { id: "processor" as const, label: "Processor" },
    { id: "buyer" as const, label: "Markets" }
  ];

  const navigationItems = [
    { label: "About", sectionId: "about" },
   
    { label: "Services", isDropdown: true },
     { label: "The Platform", sectionId: "platform" },
    { label: "Innovation", sectionId: "innovation" }
  ];

  const servicesItems = [
    {
      id: "advisory",
      title: "Technical & Investment Advisory Services",
      tag: "Strategic Support"
    },
    {
      id: "quality",
      title: "Quality Assurance, Standards and Certification",
      tag: "Export Compliance"
    },
    {
      id: "marketplace",
      title: "Market Access & Digital Market Place",
      tag: "Trade Enablement"
    },

    {
      id: "innovation",
      title: "Research, Development and Innovation ",
      tag: "Trade Enablement"
    }
  ];

  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-sm transition-all duration-300",
        scrolled ? "py-2 shadow-lg" : "py-4 shadow-md"
      )}>
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <Link href="/">
                <img 
                  src="/uploads/logos/elmeena.svg" 
                  alt="El-Meena Farms Logo"
                  className="h-10 w-auto sm:h-12 md:h-14"
                />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigationItems.map((item) => {
                if (item.isDropdown) {
                  return (
                    <div 
                      key={item.label}
                      className="relative"
                      ref={dropdownRef}
                    >
                      <button
                        type="button"
                        onMouseEnter={handleServicesMouseEnter}
                        onMouseLeave={handleServicesMouseLeave}
                        className={cn(
                          "flex items-center gap-2 text-sm font-bold text-gray-800 transition-all duration-300 cursor-pointer",
                          "relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#39b54a] after:transition-all after:duration-300",
                          "hover:text-[#39b54a] hover:after:w-full hover:shadow-[0_4px_12px_rgba(57,181,74,0.15)] hover:px-3 hover:py-2 hover:rounded-lg hover:bg-[#39b54a]/5"
                        )}
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {/* Services Dropdown */}
                      {servicesDropdownOpen && (
                        <div 
                          className="absolute top-full left-0 mt-4 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-in slide-in-from-top-2 duration-200"
                          onMouseEnter={handleDropdownMouseEnter}
                          onMouseLeave={handleDropdownMouseLeave}
                        >
                          <div className="p-6">
                          
                            <div className="space-y-4">
                              {servicesItems.map((service) => (
                                <button
                                  key={service.id}
                                  type="button"
                                  onClick={() => {
                                    scrollToSection(service.id);
                                    setServicesDropdownOpen(false);
                                  }}
                                  className={cn(
                                    "group w-full text-left p-4 rounded-xl transition-all duration-300",
                                    "hover:bg-gradient-to-r hover:from-[#39b54a]/5 hover:to-[#8cc63f]/5",
                                    "hover:border hover:border-[#39b54a]/30 hover:shadow-lg"
                                  )}
                                >
                                  <div className="flex items-start justify-between mb-2">
                                    <div className="flex-1">
                                      <div className="flex items-center gap-3 mb-2">
                                        <CheckCircle className="h-5 w-5 text-[#39b54a] group-hover:scale-110 transition-transform" />
                                        <h4 className="font-bold text-gray-900 group-hover:text-[#39b54a] transition-colors text-base">
                                          {service.title}
                                        </h4>
                                      </div>
                                      <div className="ml-8">
                                        <span className="inline-block px-3 py-1 text-xs font-semibold text-[#39b54a] bg-[#39b54a]/10 rounded-full border border-[#39b54a]/20 group-hover:bg-[#39b54a]/20 group-hover:border-[#39b54a]/30 transition-colors">
                                          {service.tag}
                                        </span>
                                      </div>
                                    </div>
                                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-[#39b54a] group-hover:translate-x-1 transition-all" />
                                  </div>
                                </button>
                              ))}
                            </div>

                    
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => scrollToSection(item.sectionId!)}
                    className={cn(
                      "text-sm font-bold text-gray-800 transition-all duration-300 cursor-pointer whitespace-nowrap",
                      "relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-[#39b54a] after:transition-all after:duration-300",
                      "hover:text-[#39b54a] hover:after:w-full hover:shadow-[0_4px_12px_rgba(57,181,74,0.15)] hover:px-3 hover:py-2 hover:rounded-lg hover:bg-[#39b54a]/5"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}

              {/* Get Started Button with divider */}
              <div className="flex items-center gap-4">
                <div className="h-8 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent" />
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-[#39b54a] to-[#8cc63f] hover:from-[#2f9c3e] hover:to-[#7cb735] text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300"
                  // onClick={() => setIsJoinModalOpen(true)}
                >
                  {/* Get Started */}
                </Button>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-3 rounded-lg hover:bg-[#efe1d1]/30 hover:shadow-md transition-all duration-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t bg-white shadow-xl animate-in slide-in-from-top">
              <div className="py-4 space-y-4">
                {/* Mobile navigation items */}
                {navigationItems.map((item) => {
                  if (item.isDropdown) {
                    return (
                      <div key={item.label} className="px-4">
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="flex items-center justify-between w-full py-4 text-base font-bold text-gray-800 hover:bg-gradient-to-r from-[#39b54a]/5 to-transparent rounded-lg cursor-pointer hover:shadow-md transition-all duration-300 px-3"
                        >
                          <span>{item.label}</span>
                          <ChevronDown className={`h-5 w-5 transition-transform ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {mobileServicesOpen && (
                          <div className="ml-6 mt-3 space-y-4 border-l-2 border-[#39b54a]/30 pl-6">
                            {servicesItems.map((service) => (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => {
                                  scrollToSection(service.id);
                                  setMobileMenuOpen(false);
                                  setMobileServicesOpen(false);
                                }}
                                className="w-full text-left pb-4 border-b border-gray-100 last:border-0 last:pb-0"
                              >
                                <div className="flex items-center gap-3 mb-2">
                                  <CheckCircle className="h-5 w-5 text-[#39b54a]" />
                                  <div className="font-bold text-gray-900">{service.title}</div>
                                </div>
                                <div className="ml-8">
                                  <span className="inline-block px-3 py-1 text-xs font-semibold text-[#39b54a] bg-[#39b54a]/10 rounded-full border border-[#39b54a]/20">
                                    {service.tag}
                                  </span>
                                </div>
                              </button>
                            ))}
                            
                            <button
                              type="button"
                              onClick={() => {
                                scrollToSection('services');
                                setMobileMenuOpen(false);
                                setMobileServicesOpen(false);
                              }}
                              className="flex items-center gap-2 text-sm font-bold text-[#39b54a] cursor-pointer mt-6 bg-gradient-to-r from-[#39b54a]/5 to-transparent py-3 px-4 rounded-lg hover:shadow-md w-full justify-center"
                            >
                              Explore All Services
                              <ArrowRight className="h-4 w-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        scrollToSection(item.sectionId!);
                        setMobileMenuOpen(false);
                      }}
                      className="block w-full text-left px-5 py-4 text-base font-bold text-gray-800 hover:bg-gradient-to-r from-[#39b54a]/5 to-transparent rounded-lg cursor-pointer hover:shadow-md transition-all duration-300 mx-3"
                    >
                      {item.label}
                    </button>
                  );
                })}

                <div className="px-4 pt-6 border-t border-gray-200 space-y-4">
                  <div className="grid grid-cols-1 gap-3">
                    <Button 
                      className="w-full bg-gradient-to-r from-[#39b54a] to-[#8cc63f] hover:from-[#2f9c3e] hover:to-[#7cb735] text-white font-bold shadow-lg hover:shadow-xl transition-all duration-300 py-4"
                      onClick={() => {
                        setIsJoinModalOpen(true);
                        setMobileMenuOpen(false);
                      }}
                    >
                      {/* Get Started */}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Join Us Modal */}
      {/* <JoinUsModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      /> */}
    </>
  );
}