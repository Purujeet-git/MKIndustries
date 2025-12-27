"use client";

import React, { useState } from "react"; // Added useState
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react"; // For smooth transitions
import { Product } from "@/app/constants2/product1";
import { NavbarDemo } from "@/app/components/NavbarDemo";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id;
  const product = Product.find((p) => p.id === productId);

  // 1. State to track the currently active image
  const [activeImage, setActiveImage] = useState(product?.src || "");

  if (!product) {
    return <div className="h-screen flex items-center justify-center">Product not found.</div>;
  }

  // Helper to handle next/prev (optional)
  const allImages = [product.src, ...(product.images || [])];
  const router = useRouter();
  
  return (
    <div className="bg-white dark:bg-neutral-950 min-h-screen">
      <NavbarDemo />
      <div className="max-w-7xl mx-auto px-4 py-12 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left: Carousel Section */}
          <div className="flex flex-col space-y-4">
            {/* Main Image Display */}
            <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden bg-gray-100 dark:bg-neutral-900 shadow-inner">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={activeImage}
                  alt={product.title}
                  className="w-full h-full rounded-3xl object-contain p-4" // object-contain is better for hardware photos
                />
              </AnimatePresence>
            </div>

            {/* Thumbnails Row */}
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {allImages.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(img)}
                  className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === img ? "border-black dark:border-white scale-95" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} className="w-full h-full  object-cover" alt={`view-${index}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info Section */}
          <div className="flex flex-col space-y-6">
            <div>
              <span className="text-sm font-bold text-orange-600 uppercase tracking-widest">
                {product.category}
              </span>
              <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-white mt-2">
                {product.title}
              </h1>
            </div>

            <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {product.description}
            </p>

            <div className="border-y border-neutral-200 dark:border-neutral-800 py-6">
              <div className="flex items-baseline gap-2">
                
              </div>
              <p className="text-sm text-neutral-500 mt-2 font-medium">
                Minimum Order Quantity: {product.pricing.minOrderQty.toLocaleString()} units
              </p>
            </div>

            {/* Sizes Selection */}
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-400 mb-3">Available Specifications</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="px-4 py-2 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-md text-sm font-medium"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6">
              <button onClick={() => {
                router.push('/Contact')
              }} className="flex-1 bg-slate-900 dark:bg-white dark:text-slate-800 text-white py-4 rounded-xl font-bold hover:bg-amber-400 hover:text-white transition-all shadow-lg">
                Get Quotation
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}