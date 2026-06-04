'use client';

import { motion } from 'framer-motion';
import { Home, Building2, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Pressure Washing',
    description:
      'Transform your home\'s exterior with our professional residential cleaning services. We restore curb appeal and protect your investment.',
    color: 'blue',
    items: [
      'House Washing',
      'Driveway Cleaning',
      'Sidewalk Cleaning',
      'Patio Cleaning',
      'Fence Cleaning',
    ],
  },
  {
    icon: Building2,
    title: 'Commercial Pressure Washing',
    description:
      'Make a great first impression on every customer with spotless exteriors. We keep your commercial property looking professional.',
    color: 'indigo',
    items: [
      'Storefront Cleaning',
      'Parking Lot Cleaning',
      'Sidewalk Maintenance',
      'Building Exterior Cleaning',
    ],
  },
  {
    icon: Sparkles,
    title: 'Specialty Services',
    description:
      'Expert solutions for delicate surfaces and specialized cleaning needs that require a more precise, careful approach.',
    color: 'sky',
    items: [
      'Soft Washing',
      'Deck Restoration',
      'Gutter Brightening',
      'Concrete Cleaning',
    ],
  },
];

const colorMap: Record<string, { bg: string; icon: string; border: string; tag: string }> = {
  blue: {
    bg: 'bg-blue-50',
    icon: 'bg-blue-700 text-white',
    border: 'border-blue-100 hover:border-blue-300',
    tag: 'bg-blue-700/10 text-blue-700',
  },
  indigo: {
    bg: 'bg-indigo-50',
    icon: 'bg-indigo-700 text-white',
    border: 'border-indigo-100 hover:border-indigo-300',
    tag: 'bg-indigo-700/10 text-indigo-700',
  },
  sky: {
    bg: 'bg-sky-50',
    icon: 'bg-sky-600 text-white',
    border: 'border-sky-100 hover:border-sky-300',
    tag: 'bg-sky-600/10 text-sky-700',
  },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-blue-100">
            What We Do
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Our Professional Services
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Comprehensive exterior cleaning solutions for every property type — from driveways to
            downtown storefronts.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {services.map((service) => {
            const c = colorMap[service.color];
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                className={`group relative flex flex-col bg-white rounded-3xl border-2 ${c.border} p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1`}
              >
                {/* Icon */}
                <div className={`w-14 h-14 ${c.icon} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

                {/* Service list */}
                <ul className="space-y-2.5 mb-8 flex-1">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#quote"
                  className={`inline-flex items-center gap-2 text-sm font-bold ${c.tag} px-4 py-2.5 rounded-xl transition-all hover:gap-3 w-fit`}
                >
                  Get a Quote <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 mb-5">Not sure which service you need?</p>
          <a
            href="#quote"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5"
          >
            Get a Free Consultation <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
