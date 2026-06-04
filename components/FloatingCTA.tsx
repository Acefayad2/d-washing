'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, X } from 'lucide-react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Mobile floating bar */}
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          >
            <div className="bg-white border-t border-gray-200 shadow-2xl px-4 py-3 flex gap-3">
              <a
                href="tel:+14435550123"
                className="flex-1 flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
              <a
                href="#quote"
                className="flex-1 flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Free Quote
              </a>
            </div>
          </motion.div>

          {/* Desktop floating action button */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="hidden md:block fixed bottom-8 right-8 z-50"
          >
            <AnimatePresence>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute bottom-16 right-0 bg-white rounded-2xl shadow-2xl border border-gray-100 p-5 w-64 mb-2"
                >
                  <p className="font-bold text-gray-900 mb-1">Get Your Free Estimate</p>
                  <p className="text-gray-500 text-xs mb-4 leading-relaxed">
                    Most estimates delivered within 2–4 hours. No obligation.
                  </p>
                  <div className="flex flex-col gap-2">
                    <a
                      href="#quote"
                      onClick={() => setExpanded(false)}
                      className="block text-center bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 rounded-xl text-sm transition-colors"
                    >
                      Request Online
                    </a>
                    <a
                      href="tel:+14435550123"
                      className="block text-center border border-gray-200 hover:border-blue-200 text-gray-700 hover:text-blue-700 font-bold py-2.5 rounded-xl text-sm transition-colors"
                    >
                      Call (443) 555-0123
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setExpanded(!expanded)}
              aria-label="Get free quote"
              className="w-14 h-14 bg-blue-700 hover:bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-700/40 flex items-center justify-center transition-all hover:scale-110 active:scale-95"
            >
              {expanded ? (
                <X className="w-6 h-6" />
              ) : (
                <MessageSquare className="w-6 h-6" />
              )}
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
