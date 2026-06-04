'use client';

import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';

const areas = [
  'Baltimore County',
  'Towson',
  'Parkville',
  'White Marsh',
  'Owings Mills',
  'Pikesville',
  'Essex',
  'Dundalk',
  'Catonsville',
  'Baltimore City',
];

export default function ServiceArea() {
  return (
    <section id="service-areas" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-6 border border-blue-100">
              Where We Work
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Proudly Serving the Baltimore Area
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              We provide professional pressure washing and exterior cleaning services throughout
              Baltimore County and surrounding communities. Not sure if we cover your area? Just
              give us a call — we&apos;ll let you know.
            </p>

            {/* Area grid */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              {areas.map((area, i) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="flex items-center gap-2.5 bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm hover:border-blue-200 hover:shadow-md transition-all group"
                >
                  <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0" />
                  <span className="text-gray-700 font-medium text-sm">{area}</span>
                </motion.div>
              ))}
            </div>

            <a
              href="#quote"
              className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-4 rounded-2xl transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5"
            >
              Check My Area & Get a Quote <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-3xl p-10 text-white shadow-2xl"
          >
            <h3 className="text-2xl font-bold mb-2">Ready to Get Started?</h3>
            <p className="text-blue-200 mb-8 leading-relaxed">
              We offer free, no-obligation estimates for all properties in our service area. Most
              quotes are provided the same day.
            </p>

            <div className="space-y-4 mb-8">
              {[
                { label: 'Response Time', value: 'Within 2–4 hours' },
                { label: 'Estimate', value: 'Always Free' },
                { label: 'Availability', value: 'Mon–Sat, 7AM–7PM' },
                { label: 'Service Call', value: 'No Trip Charge' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-blue-200 text-sm">{item.label}</span>
                  <span className="font-bold text-sm">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="#quote"
                className="block text-center bg-white text-blue-700 hover:bg-blue-50 font-bold py-3.5 rounded-xl transition-colors"
              >
                Get Free Quote
              </a>
              <a
                href="tel:+14435550123"
                className="block text-center bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3.5 rounded-xl transition-colors"
              >
                Call (443) 555-0123
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
