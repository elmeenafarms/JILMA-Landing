"use client";

import { 
  X, 
  Star, 
  ShoppingBag, 
  MessageSquare,
  MapPin,
  User,
  BadgeCheck,
  ClipboardList,
  Leaf
} from "lucide-react";
import { Button } from "./button"; 

export default function ProductDetailsModal({ 
  product, 
  isOpen, 
  onClose 
}: { 
  product: any; 
  isOpen: boolean; 
  onClose: () => void 
}) {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">
        {/* Close Button */}
        <Button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <X className="h-5 w-5 text-gray-600" />
        </Button>

        <div className="p-6 md:p-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <div className={`${product.imageColor} h-24 w-24 rounded-xl flex items-center justify-center shrink-0`}>
              {product.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-sm font-medium text-[#39b54a]">{product.category}</span>
                  <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-amber-400 fill-current" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="text-3xl font-bold text-gray-900">{product.price}</div>
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Nutritional Information */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Nutritional Analysis</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#efe1d1]/20 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Protein</div>
                    <div className="text-xl font-bold text-[#39b54a]">{product.nutrients.protein}</div>
                  </div>
                  <div className="bg-[#efe1d1]/20 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Fiber</div>
                    <div className="text-xl font-bold text-[#39b54a]">{product.nutrients.fiber}</div>
                  </div>
                  <div className="bg-[#efe1d1]/20 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Moisture</div>
                    <div className="text-xl font-bold text-[#39b54a]">{product.nutrients.moisture}</div>
                  </div>
                  <div className="bg-[#efe1d1]/20 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Calcium</div>
                    <div className="text-xl font-bold text-[#39b54a]">{product.nutrients.calcium}</div>
                  </div>
                </div>
              </div>

              {/* Farmer Information */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Supplier Details</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-[#39b54a]/10 flex items-center justify-center">
                      <User className="h-5 w-5 text-[#39b54a]" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{product.farmer}</div>
                      <div className="text-sm text-gray-600">Verified Supplier</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    <span>{product.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Product Specifications */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Product Specifications</h4>
                <div className="space-y-3">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Harvest Date</span>
                    <span className="font-medium">{product.harvestDate}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Storage</span>
                    <span className="font-medium">{product.storage}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">{product.shipping}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="text-gray-600">Minimum Order</span>
                    <span className="font-medium">{product.minOrder}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600">Certification</span>
                    <span className="font-medium text-[#39b54a]">{product.certification}</span>
                  </div>
                </div>
              </div>

              {/* Certification Badges */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Quality Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#39b54a]/10 text-[#39b54a] text-sm">
                    <BadgeCheck className="h-4 w-4" />
                    RFQ Graded
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-sm">
                    <ClipboardList className="h-4 w-4" />
                    Lab Tested
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-600 text-sm">
                    <Leaf className="h-4 w-4" />
                    Quality Assured
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 pt-8 border-t border-gray-100 flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 bg-[#39b54a] hover:bg-[#2f9c3e]">
              <ShoppingBag className="h-5 w-5 mr-2" />
              Add to Cart
            </Button>
            <Button variant="outline" className="flex-1">
              <MessageSquare className="h-5 w-5 mr-2" />
              Contact Supplier
            </Button>
            <Button variant="ghost" onClick={onClose}>
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}