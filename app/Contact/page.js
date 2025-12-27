import React from 'react';
import { Mail, Phone, MapPin, Factory, Clock } from 'lucide-react'; // Optional: npm install lucide-react
import { NavbarDemo } from '../components/NavbarDemo';

export default function Contact() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <NavbarDemo/>
      {/* Header Section */}
      <section className="bg-slate-900 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact MK Industries</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Ready to scale your production? Partner with us for precision engineering and high-volume manufacturing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Side: Contact Information */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">Get in Touch</h2>
            <p className="text-gray-600 mb-8">
              Whether you have a concept drawing or a full-scale production plan, our technical team is ready to discuss your requirements.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Factory & Office</h4>
                <p className="text-blue-950">[Address Plot no 224 A Pooth Khurd Industrial area near Pooth haveli Delhi 110039]</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Sales Inquiries</h4>
                <p className="text-blue-950">[+91 9873435324]</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Email</h4>
                <p className="text-blue-950">[business@mkindustries.net]</p>
                <p className='text-blue-950'>[mkindustries.mfg@gmail.com]</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Business Hours</h4>
                <p className="text-blue-950">Mon - Sat: 9:00 AM - 6:00 PM (IST)</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h4 className="flex items-center gap-2 font-bold text-blue-800 mb-2">
              <Factory size={20} /> Production Capacity
            </h4>
            <p className="text-blue-700 text-sm italic">
              *Please note: Our standard Minimum Order Quantity (MOQ) is 10,000 units per order.
            </p>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Enter Company" required />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Work Email</label>
              <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="john@company.com" required />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Inquiry Type</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option>Third-Party Manufacturing</option>
                <option>New Product Development (R&D)</option>
                <option>Export Inquiry</option>
                <option>Custom Tooling</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                <option>Furniture Hardware</option>
                <option>Automobile Spare Parts</option>
                <option>Aluminium Caps</option>
                <option>Fence Fittings</option>
                <option>More Hardwares</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message / Project Requirements</label>
              <textarea rows={4} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Tell us about your project..."></textarea>
            </div>

            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition duration-300 shadow-md">
              Send Inquiry
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
              Attach technical drawings (PDF/STEP) via email for a faster quote.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}