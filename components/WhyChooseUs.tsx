'use client';

import { motion } from 'framer-motion';
import {
  ShieldCheck,
  BadgePercent,
  Wrench,
  CalendarCheck,
  ThumbsUp,
  MapPin,
} from 'lucide-react';

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Licensed & Insured',
    description:
      'Fully licensed and insured for your complete peace of mind. Every job is covered, so your property is always protected.',
  },
  {
    icon: BadgePercent,
    title: 'Free Estimates',
    description:
      'No-obligation, upfront quotes at no cost to you. We assess your property and provide a transparent, detailed estimate.',
  },
  {
    icon: Wrench,
    title: 'Professional Equipment',
    description:
      'We use commercial-grade pressure washing equipment and eco-friendly solutions to deliver superior results every time.',
  },
  {
    icon: CalendarCheck,
    title: 'Reliable Scheduling',
    description:
      'We show up on time, every time. Punctuality and dependability are cornerstones of how we do business.',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction Guaranteed',
    description:
      "We don't leave until you're 100% happy with the results. Your satisfaction is our top priority — no exceptions.",
  },
  {
    icon: MapPin,
    title: 'Locally Owned',
    description:
      'Proudly serving the Baltimore community. As a local business, we treat every customer like a neighbor — because you are.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-blue-950 to-blue-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-white/10 text-blue-200 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-white/15">
            Why D Washing
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Why Choose Us?
          </h2>
          <p className="text-blue-200/80 text-lg leading-relaxed">
            We combine professional expertise with genuine care for your property — delivering results
            that speak for themselves.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                variants={itemVariants}
                className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/25 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-500/30 transition-colors">
                  <Icon className="w-6 h-6 text-blue-300" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-blue-200/70 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom stat row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-white/10"
        >
          {[
            { value: '500+', label: 'Properties Cleaned' },
            { value: '5.0', label: 'Google Rating' },
            { value: '100%', label: 'Satisfaction Rate' },
            { value: '10+', label: 'Service Areas' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-4xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-blue-300/70 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
    </section>
  );
}
