'use client';

import { motion } from 'framer-motion';
import { MessageSquare, CalendarCheck2, Sparkles, ThumbsUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Request a Free Quote',
    description:
      'Fill out our simple quote form or give us a call. We\'ll ask a few questions about your property and the services you need.',
  },
  {
    number: '02',
    icon: CalendarCheck2,
    title: 'Schedule Service',
    description:
      'We\'ll confirm a date and time that works for your schedule. We offer flexible weekday and weekend availability.',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Professional Cleaning',
    description:
      'Our trained team arrives on time with commercial-grade equipment and gets to work restoring your property\'s appearance.',
  },
  {
    number: '04',
    icon: ThumbsUp,
    title: 'Enjoy the Results',
    description:
      'Stand back and enjoy a like-new exterior. We do a final walkthrough with you to make sure you\'re 100% satisfied.',
  },
];

export default function Process() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-blue-100">
            How It Works
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Simple 4-Step Process
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Getting your property cleaned is easy. We handle everything from quote to clean-up —
            you just sit back and enjoy the transformation.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-14 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 z-0" />

          <div className="grid md:grid-cols-4 gap-10 md:gap-6 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="flex flex-col items-center text-center"
                >
                  {/* Step circle */}
                  <div className="relative mb-6">
                    <div className="w-28 h-28 rounded-full bg-blue-700 flex items-center justify-center shadow-2xl shadow-blue-700/30 ring-4 ring-white">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    {/* Step number badge */}
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-white border-2 border-blue-200 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-blue-700">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-16"
        >
          <a
            href="#quote"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-10 py-4 rounded-2xl transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5 text-lg"
          >
            Start Step 1 — Get Your Free Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
