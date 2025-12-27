"use client";
import React from 'react';
import { NavbarDemo } from '../components/NavbarDemo';
import { ShieldCheck, Scale, AlertCircle, FileText } from 'lucide-react';

const TermsPage = () => {
  const lastUpdated = "December 2025"; // Update this date

  return (
    <div className="bg-stone-50 min-h-screen">
      <NavbarDemo />
      
      {/* Header */}
      <section className="bg-slate-900 py-20 px-4 mt-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Terms & Conditions</h1>
          <p className="text-slate-400">Last Updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto py-16 px-6 bg-white shadow-sm my-12 rounded-xl border border-stone-200">
        <div className="prose prose-stone max-w-none text-stone-700 space-y-8">
          
          <div className="flex items-start gap-4 p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg">
            <AlertCircle className="text-amber-600 mt-1 flex-shrink-0" />
            <p className="text-sm text-amber-900">
              Please read these terms carefully. By accessing our website or placing an order for manufacturing, you agree to be bound by these conditions.
            </p>
          </div>

          <section>
            <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900 mb-4">
              <Scale size={24} className="text-blue-600" /> 1. Governing Law & Jurisdiction
            </h2>
            <p>
              These terms are governed by and construed in accordance with the laws of **India**. Any disputes relating to these terms shall be subject to the exclusive jurisdiction of the courts in **New Delhi**, India.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Manufacturing & MOQs</h2>
            <p>
              MK Industries specializes in high-volume production. Our standard **Minimum Order Quantity (MOQ) is 10,000 units** unless otherwise agreed upon in writing. We reserve the right to reject orders that do not meet technical safety standards or production capacity.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Intellectual Property (IP) & Drawings</h2>
            <p>
              All technical drawings, STEP files, and designs provided by the client remain the client's property. However, any proprietary manufacturing processes, tooling modifications, or "MK Industries" internal designs remain our exclusive intellectual property.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Payment Terms</h2>
            <p>
              Prices quoted are Ex-Factory unless specified otherwise. In accordance with standard Indian industrial practice, a percentage of the total order value is required as an advance for raw material procurement, with the balance due upon Dispatch/Inspection.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Limitation of Liability</h2>
            <p>
              MK Industries shall not be liable for any indirect, incidental, or consequential damages resulting from the use of our manufactured parts in high-risk applications unless specifically certified for such use in writing.
            </p>
          </section>

          <section className="p-6 bg-slate-50 border border-slate-200 rounded-xl">
            <h2 className="text-xl font-bold text-slate-900 mb-2">6. Contact Information</h2>
            <p className="text-sm">
              For legal inquiries regarding these terms, please contact:<br />
              <strong>MK Industries Legal Dept.</strong><br />
              Email: mkindustries.mfg@gmail.com<br />
              Address: Plot no 224 A Pooth Khurd Industrial area near Pooth haveli Delhi 110039
            </p>
          </section>

        </div>
      </section>
    </div>
  );
};

export default TermsPage;