'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const highlights = [
  'Serving Baltimore County and surrounding areas',
  'Owner-operated with hands-on attention to every job',
  'Commercial-grade, eco-friendly cleaning solutions',
  'No contracts — just results you can count on',
  'Fully licensed, bonded, and insured',
  'Flexible scheduling to fit your life',
];

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '4/5' }}>
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop&crop=center"
                alt="D Washing Pressure Washing Pros professional team"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 max-w-[200px]"
            >
              <div className="text-center">
                <p className="text-4xl font-bold text-blue-700">500+</p>
                <p className="text-gray-500 text-sm font-medium mt-1 leading-tight">
                  Happy Customers in Baltimore
                </p>
              </div>
            </motion.div>

            {/* Floating experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="absolute -top-6 -left-6 bg-blue-700 rounded-2xl shadow-2xl p-5 max-w-[160px]"
            >
              <div className="text-center">
                <p className="text-3xl font-bold text-white">5★</p>
                <p className="text-blue-200 text-xs font-medium mt-1 leading-tight">
                  Average Google Rating
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-6 border border-blue-100">
              About Us
            </span>

            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Baltimore&apos;s Trusted Exterior Cleaning Experts
            </h2>

            <div className="space-y-5 text-gray-600 leading-relaxed mb-8">
              <p>
                D Washing was founded with a simple mission: deliver professional
                pressure washing services that make properties look brand new. We believe every
                home and business deserves to make a great first impression.
              </p>
              <p>
                Founded and operated locally in the Baltimore area, we bring professional-grade
                equipment and years of hands-on experience to every job. We treat every property
                as if it were our own — with care, precision, and genuine pride in our work.
              </p>
              <p>
                We serve residential homeowners and commercial property managers throughout
                Baltimore County and surrounding communities. Whether it&apos;s a single driveway or
                a full commercial exterior, we bring the same level of professionalism to every job.
              </p>
            </div>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                  <CheckCircle2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#quote"
                className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white font-bold px-7 py-4 rounded-2xl transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5"
              >
                Get a Free Quote
              </a>
              <a
                href="tel:+14435550123"
                className="inline-flex items-center justify-center border-2 border-gray-200 hover:border-blue-200 text-gray-700 hover:text-blue-700 font-bold px-7 py-4 rounded-2xl transition-all"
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
