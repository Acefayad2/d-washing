'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const info = [
  {
    icon: Phone,
    title: 'Call or Text',
    lines: ['(443) 555-0123'],
    action: { label: 'Call Now', href: 'tel:+14435550123' },
    color: 'blue',
  },
  {
    icon: Mail,
    title: 'Email Us',
    lines: ['info@dwashing.com'],
    action: { label: 'Send Email', href: 'mailto:info@dwashing.com' },
    color: 'indigo',
  },
  {
    icon: MapPin,
    title: 'Service Area',
    lines: ['Baltimore County & Surrounding Areas', 'Maryland'],
    action: { label: 'See All Areas', href: '#service-areas' },
    color: 'sky',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    lines: ['Mon – Sat: 7:00 AM – 7:00 PM', 'Sunday: By Appointment'],
    action: null,
    color: 'violet',
  },
];

const colorMap: Record<string, { ring: string; icon: string; btn: string }> = {
  blue:   { ring: 'ring-blue-100',   icon: 'bg-blue-700 text-white',   btn: 'text-blue-700 hover:text-blue-800' },
  indigo: { ring: 'ring-indigo-100', icon: 'bg-indigo-700 text-white', btn: 'text-indigo-700 hover:text-indigo-800' },
  sky:    { ring: 'ring-sky-100',    icon: 'bg-sky-600 text-white',    btn: 'text-sky-700 hover:text-sky-800' },
  violet: { ring: 'ring-violet-100', icon: 'bg-violet-600 text-white', btn: 'text-violet-700 hover:text-violet-800' },
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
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
            Get In Touch
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Contact Us
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Have questions? Ready to schedule? We&apos;re available 6 days a week and typically respond
            within a couple of hours.
          </p>
        </motion.div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {info.map((item, index) => {
            const c = colorMap[item.color];
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white border-2 border-gray-100 hover:border-gray-200 rounded-2xl p-7 text-center transition-all hover:shadow-lg group`}
              >
                <div className={`w-14 h-14 ${c.icon} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg ring-4 ${c.ring}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-3">{item.title}</h3>
                {item.lines.map((line) => (
                  <p key={line} className="text-gray-500 text-sm leading-relaxed">{line}</p>
                ))}
                {item.action && (
                  <a
                    href={item.action.href}
                    className={`inline-block mt-4 text-sm font-bold ${c.btn} underline underline-offset-2 transition-colors`}
                  >
                    {item.action.label}
                  </a>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden border border-gray-200 shadow-lg"
        >
          <iframe
            title="D Washing Pressure Washing Pros Service Area — Baltimore County, MD"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196483.72!2d-76.7902!3d39.2904!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c803aed6f483b7%3A0x44896a84223e758!2sBaltimore+County%2C+MD!5e0!3m2!1sen!2sus!4v1"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
