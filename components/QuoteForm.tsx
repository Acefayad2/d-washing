'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

const services = [
  'House Washing',
  'Driveway Cleaning',
  'Sidewalk / Walkway Cleaning',
  'Patio Cleaning',
  'Fence Cleaning',
  'Deck Restoration',
  'Soft Washing',
  'Gutter Brightening',
  'Concrete Cleaning',
  'Storefront Cleaning',
  'Parking Lot Cleaning',
  'Building Exterior Cleaning',
  'Other / Multiple Services',
];

interface FormData {
  name: string;
  phone: string;
  email: string;
  address: string;
  service: string;
  propertyType: string;
  message: string;
}

const defaultForm: FormData = {
  name: '',
  phone: '',
  email: '',
  address: '',
  service: '',
  propertyType: '',
  message: '',
};

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>(defaultForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    // Simulate API call — replace with real endpoint (e.g. Formspree, Resend, SendGrid)
    await new Promise((r) => setTimeout(r, 1500));
    setStatus('success');
  };

  const inputClass =
    'w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm';

  const labelClass = 'block text-sm font-semibold text-gray-700 mb-1.5';

  return (
    <section id="quote" className="py-24 md:py-32 bg-gradient-to-b from-blue-950 to-blue-900 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-white/10 text-blue-200 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-white/15">
            Free Estimate
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Get Your Free Quote Today
          </h2>
          <p className="text-blue-200/80 text-lg max-w-xl mx-auto">
            Fill out the form below and we&apos;ll get back to you within a few hours with a detailed,
            no-obligation estimate.
          </p>
        </motion.div>

        {/* Form card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl shadow-2xl p-8 md:p-10"
        >
          {status === 'success' ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">We Got Your Request!</h3>
              <p className="text-gray-500 text-lg mb-8 max-w-md mx-auto">
                Thank you, {form.name}! We&apos;ll review your request and reach out to{' '}
                <strong>{form.phone || form.email}</strong> within a few hours.
              </p>
              <button
                onClick={() => { setForm(defaultForm); setStatus('idle'); }}
                className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-3 rounded-xl transition-all"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label className={labelClass} htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="John Smith"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className={labelClass} htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(443) 555-0123"
                    value={form.phone}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label className={labelClass} htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Address */}
                <div>
                  <label className={labelClass} htmlFor="address">Property Address *</label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    placeholder="123 Main St, Towson, MD"
                    value={form.address}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Service */}
                <div>
                  <label className={labelClass} htmlFor="service">Service Needed *</label>
                  <select
                    id="service"
                    name="service"
                    required
                    value={form.service}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Property type */}
                <div>
                  <label className={labelClass} htmlFor="propertyType">Property Type *</label>
                  <select
                    id="propertyType"
                    name="propertyType"
                    required
                    value={form.propertyType}
                    onChange={handleChange}
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="">Select type...</option>
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="HOA / Community">HOA / Community</option>
                    <option value="Industrial">Industrial</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="mb-8">
                <label className={labelClass} htmlFor="message">
                  Additional Details <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Describe what needs to be cleaned, any special concerns, or questions you have..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending Your Request...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Get My Free Estimate
                  </>
                )}
              </button>

              <p className="text-center text-gray-400 text-xs mt-4">
                We respond within 2–4 hours · No spam · No obligation
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
