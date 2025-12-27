import React from 'react';
import { NavbarDemo } from '../components/NavbarDemo';
import { Settings, FlaskConical, Layers, CheckCircle2 } from 'lucide-react'; // Optional for icons

const ServicesPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <NavbarDemo />

      {/* Hero Section */}
      <div className="bg-slate-900 py-20 px-6 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
          Services & Capabilities
        </h1>
        <p className="max-w-3xl mx-auto text-slate-300 text-lg md:text-xl leading-relaxed">
          At MK Industries, we transform raw concepts into precision-engineered realities. 
          Our services are built on technical expertise, advanced machinery, and a commitment 
          to global manufacturing standards.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-16 space-y-24">
        
        {/* Service 1: Alternating Layout */}
        <section className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-sm">
              <Settings size={20} /> Engineering
            </div>
            <h2 className="text-3xl font-bold text-slate-800">1. Third-Party & OEM Manufacturing</h2>
            <p className="text-slate-600 leading-relaxed">
              We provide end-to-end manufacturing solutions for high-precision sheet metal components. 
              As a trusted partner for OEMs and global brands, we handle the complexities of 
              large-scale production.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Scalable Infrastructure: Optimized for high-volume output.",
                "Precision Execution: Advanced punching, bending, and forming.",
                "End-to-End Management: From procurement to final packaging."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2 w-full h-64 bg-slate-200 rounded-2xl overflow-hidden border-slate-300">
  <img 
    src='/services1.jpg' 
    className="w-full h-full object-cover" 
    alt='service 3'
  />
</div>
        </section>

        {/* Service 2: Image on Left */}
        <section className="flex flex-col md:flex-row-reverse items-center gap-12">
          <div className="md:w-1/2 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-sm">
              <FlaskConical size={20} /> Innovation
            </div>
            <h2 className="text-3xl font-bold text-slate-800">2. R&D & New Product Development</h2>
            <p className="text-slate-600 leading-relaxed">
              Our dedicated R&D wing acts as an extension of your own engineering team, 
              bridging the gap between a design and a manufacturable product.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                "Concept to Reality: Work from sketches, samples, or CAD.",
                "Value Engineering: Structural integrity and cost optimization.",
                "Rapid Tooling: In-house bespoke dies to reduce time-to-market."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-slate-700">
                  <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:w-1/2 w-full h-64 bg-slate-200 rounded-2xl overflow-hidden border-slate-300">
  <img 
    src='/service2.jpg' 
    className="w-full h-full object-cover" 
    alt='service 3'
  />
</div>
        </section>

        {/* Service 3: Material Section */}
        <section className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-4">
            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-widest text-sm">
              <Layers size={20} /> Versatility
            </div>
            <h2 className="text-3xl font-bold text-slate-800">3. Material & Surface Expertise</h2>
            <p className="text-slate-600 leading-relaxed">
              We offer a vast spectrum of material and finishing options to ensure your components 
              perform in even the most demanding environments.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                <h4 className="font-bold text-slate-800 mb-1">Materials</h4>
                <p className="text-sm text-slate-600">SS, Mild Steel, Aluminum, Brass, Copper.</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                <h4 className="font-bold text-slate-800 mb-1">Finishes</h4>
                <p className="text-sm text-slate-600">Powder Coating, Zinc/Chrome Plating, Anodizing.</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full h-64 bg-slate-200 rounded-2xl overflow-hidden border-slate-300">
  <img 
    src='/service3.jpg' 
    className="w-full h-full object-cover" 
    alt='service 3'
  />
</div>
        </section>

        {/* Why Partner Section */}
        <section className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Why Partner with MK Industries?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">10,000+</div>
              <p className="font-semibold text-blue-100 uppercase text-sm tracking-wide">Consistency at Scale</p>
              <p className="text-blue-50 text-sm">Ensuring the 10,000th piece is identical to the first.</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">In-House</div>
              <p className="font-semibold text-blue-100 uppercase text-sm tracking-wide">Reduced Lead Times</p>
              <p className="text-blue-50 text-sm">No third-party dependency for tooling or development.</p>
            </div>
            <div className="text-center space-y-2">
              <div className="text-4xl font-bold">Global</div>
              <p className="font-semibold text-blue-100 uppercase text-sm tracking-wide">Export Ready</p>
              <p className="text-blue-50 text-sm">Manufactured to meet rigorous international standards.</p>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ServicesPage;