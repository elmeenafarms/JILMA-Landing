"use client";

import { useState } from "react";
import { 
  Sprout, 
  Users, 
  Factory, 
  Store as StoreIcon, 
  X, 
  Check, 
  UserPlus,
  Home,
  Briefcase
} from "lucide-react";
import { Button } from "./button";
import { cn } from "~/lib/cn"; 

export default function JoinUsModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    userType: "",
    fullName: "",
    email: "",
    phone: "",
    location: "",
    organizationName: "",
    organizationType: "",
    farmSize: "",
    annualProduction: "",
    alfalfaExperience: "",
    primaryGoal: "",
    termsAccepted: false
  });

  const userTypes = [
    { 
      id: "farmer", 
      label: "Alfalfa Farmer", 
      description: "Grow and sell premium alfalfa",
      icon: <Sprout className="h-8 w-8 text-[#39b54a]" />,
      features: ["Sell your alfalfa", "Get quality grading", "Connect with processors", "Market insights"]
    },
    { 
      id: "organization", 
      label: "Farm Organization", 
      description: "Cooperatives & farming groups",
      icon: <Users className="h-8 w-8 text-[#39b54a]" />,
      features: ["Manage multiple farms", "Bulk selling", "Group benefits", "Coordinated logistics"]
    },
    { 
      id: "processor", 
      label: "Processor", 
      description: "Process alfalfa into feed",
      icon: <Factory className="h-8 w-8 text-[#39b54a]" />,
      features: ["Source quality alfalfa", "Supplier network", "Quality assurance", "Bulk purchasing"]
    },
    { 
      id: "buyer", 
      label: "Markets", 
      description: "Purchase alfalfa products",
      icon: <StoreIcon className="h-8 w-8 text-[#39b54a]" />,
      features: ["Browse products", "Quality testing", "Direct sourcing", "Bulk discounts"]
    }
  ];

  const farmSizes = [
    "Small (1-10 acres)",
    "Medium (11-50 acres)",
    "Large (51-200 acres)",
    "Commercial (200+ acres)"
  ];

  const experienceLevels = [
    "Beginner (0-2 years)",
    "Intermediate (3-5 years)",
    "Experienced (6-10 years)",
    "Expert (10+ years)"
  ];

  const primaryGoals = [
    "Increase alfalfa quality",
    "Expand market access",
    "Reduce production costs",
    "Improve farming techniques",
    "Connect with buyers/processors",
    "Get better prices"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleUserTypeSelect = (type: string) => {
    setFormData(prev => ({ ...prev, userType: type }));
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for joining El-meena Farms! We will contact you shortly.');
    onClose();
    setStep(1);
    setFormData({
      userType: "",
      fullName: "",
      email: "",
      phone: "",
      location: "",
      organizationName: "",
      organizationType: "",
      farmSize: "",
      annualProduction: "",
      alfalfaExperience: "",
      primaryGoal: "",
      termsAccepted: false
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => {
            onClose();
            setStep(1);
          }}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <X className="h-5 w-5 text-gray-600" />
        </button>

        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#efe1d1]/30 px-4 py-2 text-sm font-semibold text-[#39b54a] mb-4">
              <UserPlus className="h-4 w-4" />
              Join El-meena Farms
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {step === 1 ? "How would you like to join?" : "Tell us about yourself"}
            </h2>
            <p className="text-gray-600">
              {step === 1 
                ? "Select your role to get started with the right features"
                : "Complete your profile to access premium features"}
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 1 ? 'bg-[#39b54a] text-white' : 'bg-gray-200 text-gray-600'}`}>
                1
              </div>
              <div className={`h-1 w-16 ${step >= 2 ? 'bg-[#39b54a]' : 'bg-gray-200'}`}></div>
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${step >= 2 ? 'bg-[#39b54a] text-white' : 'bg-gray-200 text-gray-600'}`}>
                2
              </div>
            </div>
          </div>

          {/* Step 1: User Type Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                {userTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => handleUserTypeSelect(type.id)}
                    className={`p-6 rounded-xl border-2 text-left transition-all duration-300 ${
                      formData.userType === type.id
                        ? 'border-[#39b54a] bg-[#39b54a]/5'
                        : 'border-gray-200 hover:border-[#39b54a]/50 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${
                        formData.userType === type.id ? 'bg-[#39b54a]/10' : 'bg-gray-100'
                      }`}>
                        {type.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-1">{type.label}</h3>
                        <p className="text-sm text-gray-600 mb-3">{type.description}</p>
                        <ul className="space-y-1">
                          {type.features.map((feature, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                              <Check className="h-3 w-3 text-[#39b54a]" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-center text-sm text-gray-500">
                Already have an account?{" "}
                <button className="text-[#39b54a] hover:underline font-medium">
                  Sign in here
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Registration Form */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* User Type Display */}
              <div className="p-4 rounded-lg bg-[#efe1d1]/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {userTypes.find(t => t.id === formData.userType)?.icon}
                    <div>
                      <div className="font-medium text-gray-900">
                        {userTypes.find(t => t.id === formData.userType)?.label}
                      </div>
                      <div className="text-sm text-gray-600">
                        {userTypes.find(t => t.id === formData.userType)?.description}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-sm text-[#39b54a] hover:underline"
                  >
                    Change
                  </button>
                </div>
              </div>

              {/* Personal Information */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                    placeholder="+234 800 000 0000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                    placeholder="State, Country"
                  />
                </div>
              </div>

              {/* Organization/Farm Information */}
              {(formData.userType === 'farmer' || formData.userType === 'organization') && (
                <>
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Home className="h-5 w-5 text-[#39b54a]" />
                      Farm Information
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Farm/Organization Name
                        </label>
                        <input
                          type="text"
                          name="organizationName"
                          value={formData.organizationName}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                          placeholder="Your farm name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Farm Size
                        </label>
                        <select
                          name="farmSize"
                          value={formData.farmSize}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                        >
                          <option value="">Select farm size</option>
                          {farmSizes.map((size) => (
                            <option key={size} value={size}>{size}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Annual Alfalfa Production
                        </label>
                        <input
                          type="text"
                          name="annualProduction"
                          value={formData.annualProduction}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                          placeholder="e.g., 500 quintals/year"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Alfalfa Farming Experience
                        </label>
                        <select
                          name="alfalfaExperience"
                          value={formData.alfalfaExperience}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                        >
                          <option value="">Select experience level</option>
                          {experienceLevels.map((level) => (
                            <option key={level} value={level}>{level}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {/* Processor/Buyer Information */}
              {(formData.userType === 'processor' || formData.userType === 'buyer') && (
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Briefcase className="h-5 w-5 text-[#39b54a]" />
                    Business Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Organization/Business Name
                      </label>
                      <input
                        type="text"
                        name="organizationName"
                        value={formData.organizationName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                        placeholder="Your business name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Business Type
                      </label>
                      <input
                        type="text"
                        name="organizationType"
                        value={formData.organizationType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-[#39b54a] focus:ring-2 focus:ring-[#39b54a]/20 outline-none transition-all"
                        placeholder="e.g., Dairy Farm, Feed Mill, etc."
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Additional Information */}
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  What are your primary goals with El-meena Farms?
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {primaryGoals.map((goal) => (
                    <label key={goal} className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-[#39b54a]/50 cursor-pointer">
                      <input
                        type="checkbox"
                        name="primaryGoal"
                        value={goal}
                        checked={formData.primaryGoal === goal}
                        onChange={() => setFormData(prev => ({ ...prev, primaryGoal: goal }))}
                        className="h-4 w-4 text-[#39b54a] focus:ring-[#39b54a]"
                      />
                      <span className="text-sm text-gray-700">{goal}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="border-t pt-6">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleInputChange}
                    required
                    className="h-5 w-5 mt-1 text-[#39b54a] focus:ring-[#39b54a]"
                  />
                  <div className="text-sm text-gray-600">
                    I agree to the{" "}
                    <a href="#" className="text-[#39b54a] hover:underline">Terms of Service</a>{" "}
                    and{" "}
                    <a href="#" className="text-[#39b54a] hover:underline">Privacy Policy</a>.
                    I understand that El-meena Farms will contact me regarding my application.
                  </div>
                </label>
              </div>

              {/* Form Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 rounded-lg bg-[#39b54a] text-white hover:bg-[#2f9c3e] transition-colors font-medium"
                >
                  Complete Registration
                </button>
              </div>

              <div className="text-center text-sm text-gray-500">
                By joining, you agree to receive emails from El-meena Farms about platform updates and opportunities.
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}