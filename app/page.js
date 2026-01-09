"use client"
import { NavbarDemo } from "./components/NavbarDemo";
import { DirectionAwareHover } from "./components/ui/direction-aware-hover";
import { 
  Mail, Phone, MapPin, Facebook, Linkedin, ArrowRight, 
  Settings, Factory, ShieldCheck, Globe, Hammer, Zap, 
  Cpu, Activity, ClipboardCheck 
} from "lucide-react";
import Image from "next/image";
import { CarouselDemo } from "./components/CarouselDemo";
import { motion } from 'framer-motion';
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  
  return (
    <div className="bg-white selection:bg-amber-200">
      <NavbarDemo />

      {/* ================= 1. HERO SECTION (Industrial Redesign) ================= */}
      <section className="relative min-h-screen flex items-center bg-[#0f172a] overflow-hidden pt-20">
        {/* Subtle Industrial Grid Overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(#94a3b8 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left order-1"
          >
            <div className="flex items-center gap-2 mb-6 text-amber-500 font-bold tracking-[0.2em] uppercase text-xs sm:text-sm">
              <span className="w-10 h-[2px] bg-amber-500"></span>
              ISO Certified Manufacturing
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] mb-6 uppercase tracking-tight">
              Precision <span className="text-amber-500">Sheet Metal</span> <br /> 
              Fabrication.
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed border-l-4 border-amber-500 pl-6">
              Leading Manufacturer & Exporter of high-quality industrial hardware. 
              <span className="text-white font-semibold"> 30+ Years of Excellence</span> with specialized In-House Tool Room & OEM capabilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => router.push('/products')}
                className="bg-amber-500 text-slate-900 px-8 py-4 font-bold flex items-center justify-center gap-2 hover:bg-white transition-all duration-300 shadow-2xl shadow-amber-500/20"
              >
                REQUEST A QUOTE <ArrowRight size={18} />
              </button>
              <button
                onClick={() => router.push('/about')}
                className="border border-slate-500 text-white px-8 py-4 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all duration-300"
              >
                VIEW CAPABILITIES
              </button>
            </div>
          </motion.div>

          <div className="order-2 relative">
             <div className="absolute -inset-4 bg-amber-500/10 rounded-xl blur-3xl"></div>
             <CarouselDemo />
          </div>
        </div>
      </section>

      {/* ================= 2. TRUST METRICS BAR ================= */}
      <div className="bg-amber-500 py-10 relative z-20 shadow-xl">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Years Experience", value: "30+", icon: <Activity size={20}/> },
            { label: "In-House Dies", value: "500+", icon: <Hammer size={20}/> },
            { label: "Export Markets", value: "Global Reach", icon: <Globe size={20}/> },
            { label: "Production", value: "High-Volume", icon: <Zap size={20}/> },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center text-slate-900 border-r border-slate-900/10 last:border-0">
              <span className="mb-2 opacity-80">{stat.icon}</span>
              <span className="text-3xl font-black tracking-tighter">{stat.value}</span>
              <span className="text-[10px] uppercase font-bold tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 3. ADVANCED MANUFACTURING INFRASTRUCTURE ================= */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 skew-x-12 transform translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 leading-none">
                Manufacturing <span className="text-amber-500 underline decoration-4 underline-offset-8">Infrastructure</span>
              </h2>
              <p className="text-slate-400 text-lg mt-6">
                Our Delhi-based facility is equipped with high-tonnage power presses and precision 
                tooling capabilities to handle complex OEM requirements for global markets.
              </p>
            </div>
            <div className="mt-8 md:mt-0">
               <div className="bg-slate-800 border border-slate-700 p-8 rounded-sm text-center">
                  <p className="text-amber-500 font-black text-4xl mb-1 italic">10,000+</p>
                  <p className="text-slate-400 text-xs uppercase font-bold tracking-[0.2em]">Daily Units Produced</p>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "In-House Tool Room", 
                icon: <Settings />, 
                desc: "Specialized in designing custom dies and molds, reducing lead times for new development." 
              },
              { 
                title: "Power Pressing", 
                icon: <Factory />, 
                desc: "Equipped with power presses ranging from 10T to 200T for high-precision punching." 
              },
              { 
                title: "Surface Finishing", 
                icon: <Zap />, 
                desc: "Automated lines for powder coating and zinc plating to ensure export-grade durability." 
              },
              { 
                title: "Quality Control", 
                icon: <ShieldCheck />, 
                desc: "Rigorous QC protocols including tensile testing and salt spray testing for global standards." 
              }
            ].map((cap, i) => (
              <div key={i} className="group bg-slate-800/40 p-8 border-b-4 border-transparent hover:border-amber-500 hover:bg-slate-800 transition-all duration-300">
                <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors">
                  <span className="text-amber-500 group-hover:text-slate-900 transition-colors">{cap.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 uppercase tracking-tight">{cap.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>

          {/* Workflow Steps */}
          <div className="mt-20 pt-20 border-t border-slate-800">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {[
                  { step: "01", title: "CAD/CAM Design", desc: "Technical blueprints created from your samples or drawings." },
                  { step: "02", title: "Custom Tooling", desc: "Our die makers develop specialized tools for mass production." },
                  { step: "03", title: "Global Export", desc: "Standardized packaging and logistics for international shipping." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-center group">
                    <span className="text-6xl font-black text-slate-800 group-hover:text-amber-500/20 transition-colors">{item.step}</span>
                    <div>
                      <h4 className="font-bold text-amber-500 uppercase mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-xs uppercase tracking-wider leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* ================= 4. PRODUCT CATEGORIES ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
                <div>
                    <h2 className="text-4xl font-black text-slate-900 uppercase tracking-tighter">Export Categories</h2>
                    <div className="h-1.5 w-24 bg-amber-500 mt-4"></div>
                </div>
                <button onClick={() => router.push('/products')} className="flex items-center gap-2 text-slate-900 font-bold hover:text-amber-600 transition-colors tracking-widest text-sm">
                    VIEW ALL PRODUCTS <ArrowRight size={18}/>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: "Industrial Hardware", img: "/IMG_3372.jpg", url: "/products" },
                { title: "Automobile Spare Parts", img: "/IMG_3530.jpg", url: "/automobile" },
                { title: "Fence Fittings", img: "/IMG_3503.jpg", url: "/fence" },
            ].map((cat, index) => (
                <div key={index} className="group bg-slate-100 overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl transition-all duration-500">
                    <div className="relative h-[450px] w-full overflow-hidden">
                        <Image 
                            src={cat.img} 
                            alt={cat.title} 
                            fill 
                            className="object-cover grayscale hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80"></div>
                        <div className="absolute bottom-8 left-8 right-8">
                            <h3 className="text-2xl font-black text-white mb-6 tracking-tight uppercase leading-tight">{cat.title}</h3>
                            <button onClick={() => router.push(cat.url)} className="w-full bg-amber-500 py-4 text-slate-900 font-black text-xs uppercase flex items-center justify-center gap-2 hover:bg-white transition-colors">
                                View Technical Specifications <ArrowRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            </div>
        </div>
      </section>

      {/* ================= 5. FOOTER (Industrial Slate) ================= */}
      <footer className="bg-[#0b1120] text-slate-400 pt-20 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1">
            <h3 className="text-white text-2xl font-black mb-6 uppercase tracking-tighter">
              MK <span className="text-amber-500">Industries</span>
            </h3>
            <p className="text-sm leading-relaxed mb-6">
               A legacy of 30 years in precision sheet metal manufacturing. We provide end-to-end OEM solutions for global infrastructure and automotive sectors.
            </p>
            <div className="flex gap-3">
               <div className="p-2 bg-slate-800 rounded-sm hover:text-amber-500 cursor-pointer transition-colors"><Facebook size={18}/></div>
               <div className="p-2 bg-slate-800 rounded-sm hover:text-amber-500 cursor-pointer transition-colors"><Linkedin size={18}/></div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Divisions</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
              <li className="hover:text-amber-500 transition-colors"><a href="/products">Hardware</a></li>
              <li className="hover:text-amber-500 transition-colors"><a href="/automobile">Automobile</a></li>
              <li className="hover:text-amber-500 transition-colors"><a href="/fence">Fencing</a></li>
              <li className="hover:text-amber-500 transition-colors"><a href="/Aluminium">Aluminium Caps</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Technical Support</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-wider">
              <li className="text-amber-500/50">MOQ: 10,000 Units</li>
              <li className="hover:text-amber-500 transition-colors"><a href="/terms">Terms of Supply</a></li>
              <li className="hover:text-amber-500 transition-colors">Quality Manual</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Plant</h4>
            <div className="flex items-start gap-4 text-xs">
              <MapPin size={20} className="text-amber-500 shrink-0" />
              <span className="leading-relaxed">Plot No. 224-A, Pooth Khurd Industrial Area, Delhi - 110039</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <Mail size={18} className="text-amber-500" />
              <span>business@mkindustries.net</span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <Phone size={18} className="text-amber-500" />
              <span>+91 9873435324</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MK Industries. Precision Engineered.</p>
          <p>Global Export Partner Since 1996</p>
        </div>
      </footer>
    </div>
  );
}