'use client';

import { Droplets, Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const navLinks = [
  { href: '#home',     label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#gallery',  label: 'Gallery' },
  { href: '#reviews',  label: 'Reviews' },
  { href: '#contact',  label: 'Contact' },
];

const serviceLinks = [
  'House Washing',
  'Driveway Cleaning',
  'Soft Washing',
  'Deck Restoration',
  'Storefront Cleaning',
  'Concrete Cleaning',
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Top CTA band */}
      <div className="bg-blue-700 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-bold text-xl md:text-2xl">Ready to restore your property?</p>
            <p className="text-blue-200 text-sm mt-1">Free estimates · Same-day response · Satisfaction guaranteed</p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <a
              href="#quote"
              className="bg-white text-blue-700 hover:bg-blue-50 font-bold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Get Free Quote
            </a>
            <a
              href="tel:+14435550123"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-colors text-sm"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-white text-lg leading-none">D Washing</p>
                <p className="text-blue-400 text-xs">Pressure Washing Pros</p>
              </div>
            </a>
            <p className="text-sm leading-relaxed mb-6">
              Professional pressure washing & exterior cleaning for homes and businesses throughout
              Baltimore County and surrounding areas.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href="https://facebook.com/bluelineexterior"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a
                href="https://instagram.com/bluelineexterior"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-gray-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Navigation</p>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm hover:text-white transition-colors hover:translate-x-0.5 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#" className="text-sm hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Services</p>
            <ul className="space-y-3">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-sm hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white font-bold mb-5 text-sm uppercase tracking-wider">Contact</p>
            <ul className="space-y-4">
              <li>
                <a href="tel:+14435550123" className="flex items-start gap-3 text-sm hover:text-white transition-colors group">
                  <Phone className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  (443) 555-0123
                </a>
              </li>
              <li>
                <a href="mailto:info@bluelineexterior.com" className="flex items-start gap-3 text-sm hover:text-white transition-colors">
                  <Mail className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                  info@bluelineexterior.com
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                <span>Baltimore County & Surrounding Areas, MD</span>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <span className="w-4 h-4 mt-0.5 flex-shrink-0 text-blue-400 font-bold">⏰</span>
                <span>Mon–Sat: 7AM – 7PM<br />Sunday: By Appointment</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs">
            © {new Date().getFullYear()} D Washing. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
