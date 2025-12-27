"use client"
import { NavbarDemo } from "./components/NavbarDemo";
import { DirectionAwareHover } from "./components/ui/direction-aware-hover";
import { Mail, Phone, MapPin, Facebook, Linkedin, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Settings, Factory, ShieldCheck } from 'lucide-react';
import { CarouselDemo } from "./components/CarouselDemo";
import { motion } from 'framer-motion';
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <div className="bg-white">
      <NavbarDemo />
      <section className="relative min-h-screen lg:min-h-[90vh] flex items-center bg-stone-50 overflow-hidden pt-24 lg:pt-0">
        {/* Background Vector Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="pattern-hex" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L37.32 10V30L20 40L2.68 30V10L20 0Z" fill="currentColor" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#pattern-hex)" />
          </svg>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">

          {/* ================= LEFT CONTENT (Now stays on top for mobile) ================= */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-1 lg:order-1"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4 lg:mb-6 text-orange-700 font-bold tracking-widest uppercase text-xs sm:text-sm">
              <span className="w-6 sm:w-8 h-[2px] bg-orange-700"></span>
              Heritage in Every Part
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-stone-900 leading-[1.1] mb-6">
              MK Industries <br />
              <span className="text-amber-500 italic">
                Manufacturer <br className="hidden sm:block" />
                and Exporter.
              </span>
            </h1>

            <div className="flex justify-center lg:justify-start">
              <button
                onClick={() => router.push('/products')}
                className="bg-slate-900 text-white px-8 py-4 rounded-none flex items-center gap-2 hover:bg-amber-500 hover:text-slate-900 transition-all duration-300 shadow-xl"
              >
                Explore Our Process <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>

          {/* ================= RIGHT VISUALS (Enlarged and appears below on mobile) ================= */}
          <CarouselDemo />

        </div>
      </section>


      {/* Trending Categories Section */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-2 italic">Trending Categories</h2>
          <div className="h-1 w-20 bg-amber-400 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Hardware", img: "/IMG_3372.jpg", url: "/products" },
            { title: "Automobile Spare Parts", img: "/IMG_3530.jpg", url: "/automobile" },
            { title: "Fence Fittings", img: "/IMG_3503.jpg", url: "/fence" },
          ].map((cat, index) => (
            <div key={index} className="group relative bg-slate-50 rounded-2xl h-fit overflow-hidden border border-slate-100 transition-all hover:shadow-xl p-4 flex flex-col items-center">
              <div className="w-full h-[50vh] aspect-square overflow-hidden rounded-xl mb-6">
                <DirectionAwareHover
                  imageUrl={cat.img}
                  className="w-full" // Removed h-[90vh]
                >
                  <p className="font-bold text-lg md:text-xl">{cat.title}</p>
                </DirectionAwareHover>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-4">{cat.title}</h3>
              <button onClick={() => {
                router.push(`${cat.url}`)
              }} className="flex items-center gap-2 cursor-pointer px-6 py-2 rounded-full border-2 border-amber-400 text-slate-800 font-semibold hover:bg-amber-400 transition-colors group">
                View Products
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* About/Services Teaser Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Engineering Your Success</h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              MK Industries is a leading manufacturer and exporter specializing in high-quality
              sheet metal components and industrial hardware. With 30 years of manufacturing
              excellence, we connect global businesses with precision-engineered products.
            </p>
            <div className="grid grid-cols-3 gap-4 py-4">

              <div onClick={() => {
                router.push('/Services')
              }} className="bg-white p-3 cursor-pointer shadow-sm border-t-4 border-amber-400 text-center font-bold text-sm text-slate-700">
                IMPORTS
              </div>
              <div onClick={() => {
                router.push('/Services')
              }} className="bg-white p-3 cursor-pointer shadow-sm border-t-4 border-amber-400 text-center font-bold text-sm text-slate-700">
                EXPORTS
              </div>
              <div onClick={() => {
                router.push('/Services')
              }} className="bg-white p-3 cursor-pointer shadow-sm border-t-4 border-amber-400 text-center font-bold text-sm text-slate-700">
                COLLABORATION
              </div>
            </div>
            <button onClick={() => {
              router.push("/about")
            }} className="bg-slate-900 cursor-pointer text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition-colors">
              Learn More About Us
            </button>
          </div>
          <div className="md:w-1/2 h-[450px] hidden md:block bg-slate-200 rounded-3xl overflow-hidden relative shadow-2xl border-8 border-white">
            {/* Replace with actual image */}
            <div className="absolute inset-0 flex items-center justify-center hover:bg-amber-100 transition-all duration-500 text-slate-400 italic">
              <Image src={'/mainphoto.jpeg'} height={500} width={500} alt="Manufacturing" className="rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[2.5rem] p-12 text-center relative overflow-hidden">
          {/* Decorative Background element */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 blur-3xl -mr-32 -mt-32"></div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Looking for a <span className="text-amber-400">Reliable Manufacturing Partner?</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10">
            We specialize in large-scale exports and precision engineering. Connect with our technical team today for a custom quote on your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button onClick={() => { router.push('/Contact') }} className="px-8 py-4 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold rounded-xl transition-all scale-100 cursor-pointer   hover:scale-105">
              Request a Bulk Quote
            </button>
            <button className="px-8 py-4 cursor-pointer bg-transparent border border-slate-700 hover:border-slate-500 text-white font-bold rounded-xl transition-all">
              Verify Certification
            </button>
          </div>
        </div>
      </section>
      {/* Modern Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-2xl font-bold mb-6">MK Industries</h3>
            <p className="text-sm leading-relaxed text-slate-400">
              With a legacy spanning over three decades, we have moved beyond being just a manufacturer to becoming a trusted partner in industrial excellence. Our 30-year journey is defined by a relentless pursuit of precision—where every component we produce meets the most rigorous global benchmarks. We believe that reliability isn't just a goal.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/products">Furniture Hardware</a></li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/automobile">Automobile Spare Parts</a></li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/Aluminium">Aluminium Cap</a></li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/fence">Fence Fittings</a></li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/more">More Hardware</a></li>
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Inquiries</h4>
            <ul className="space-y-4 text-sm">
              <li className="hover:text-amber-400 cursor-pointer transition-colors  italic">MOQ: 10,000 Pieces</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-amber-400 cursor-pointer transition-colors"><a href="/terms">Terms of Service</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Connect With Us</h4>
            <div className="flex items-center gap-3 text-sm">
              <Mail size={18} className="text-amber-400" />
              <div className=""><p className="hover:text-amber-400">business@mkindustries.net</p>
              <p>mkindustries.mfg@gmail.com</p></div>
              
              <span></span><span></span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={18} className="text-amber-400" />
              <span>+91 9873435324</span>
            </div>
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={18} className="text-amber-400 shrink-0" />
              <span>Address Plot no 224 A Pooth Khurd Industrial area near Pooth haveli Delhi 110039</span>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="p-2 bg-slate-800 rounded-full hover:bg-amber-400 hover:text-slate-900 transition-all cursor-pointer">
                <Facebook size={20} />
              </div>
              <div className="p-2 bg-slate-800 rounded-full hover:bg-amber-400 hover:text-slate-900 transition-all cursor-pointer">
                <Linkedin size={20} />
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 max-w-7xl mx-auto px-6 pt-8 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} MK Industries. All Rights Reserved. Designed for Excellence.</p>
        </div>
      </footer>
    </div>
  );
}