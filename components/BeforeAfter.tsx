'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

interface SliderProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle: string;
}

function BeforeAfterSlider({ imageSrc, imageAlt, title, subtitle }: SliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 2), 98);
    setPosition(pct);
  }, []);

  const onMouseDown = () => { isDragging.current = true; };
  const onMouseUp = () => { isDragging.current = false; };
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  };
  const onTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  };

  useEffect(() => {
    const up = () => { isDragging.current = false; };
    window.addEventListener('mouseup', up);
    return () => window.removeEventListener('mouseup', up);
  }, []);

  return (
    <div className="group">
      {/* Slider container */}
      <div
        ref={containerRef}
        className="relative overflow-hidden rounded-2xl cursor-ew-resize select-none shadow-xl"
        style={{ aspectRatio: '4/3' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onTouchMove={onTouchMove}
      >
        {/* After image (full width, clean/bright) */}
        <div className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            draggable={false}
          />
          {/* After label */}
          <div
            className="absolute top-4 right-4 transition-opacity duration-200"
            style={{ opacity: position < 85 ? 1 : 0 }}
          >
            <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              AFTER
            </span>
          </div>
        </div>

        {/* Before image (desaturated/dark overlay, clipped to left) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            style={{ filter: 'saturate(0.15) brightness(0.55)' }}
            draggable={false}
          />
          {/* Before label */}
          <div
            className="absolute top-4 left-4 transition-opacity duration-200"
            style={{ opacity: position > 15 ? 1 : 0 }}
          >
            <span className="bg-gray-700 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
              BEFORE
            </span>
          </div>
        </div>

        {/* Divider line */}
        <div
          className="absolute inset-y-0 w-0.5 bg-white/90 shadow-xl"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          onMouseDown={onMouseDown}
        >
          {/* Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-ew-resize ring-2 ring-white/30">
            <ArrowLeftRight className="w-5 h-5 text-blue-700" />
          </div>
        </div>

        {/* Hint text on first load */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-none">
          <span className="bg-black/50 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Drag to compare
          </span>
        </div>
      </div>

      {/* Caption */}
      <div className="mt-4 px-1">
        <h3 className="font-bold text-gray-900 text-base">{title}</h3>
        <p className="text-gray-500 text-sm mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

const transformations = [
  {
    imageSrc:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&fit=crop&crop=center',
    imageAlt: 'Driveway pressure washing transformation',
    title: 'Driveway Cleaning',
    subtitle: 'Removes oil stains, algae & years of grime',
  },
  {
    imageSrc:
      'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&q=80&fit=crop&crop=top',
    imageAlt: 'House siding soft wash transformation',
    title: 'House Washing',
    subtitle: 'Soft wash removes mold, mildew & dirt safely',
  },
  {
    imageSrc:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80&fit=crop&crop=center',
    imageAlt: 'Deck and patio pressure washing',
    title: 'Deck & Patio Cleaning',
    subtitle: 'Reveals the original beauty of weathered wood',
  },
  {
    imageSrc:
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80&fit=crop&crop=center',
    imageAlt: 'Exterior and concrete cleaning',
    title: 'Concrete & Exterior Cleaning',
    subtitle: 'Brightens surfaces that foot traffic stains over time',
  },
];

export default function BeforeAfter() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-gray-50">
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
            Before & After Gallery
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            Real Results, Real Properties
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed">
            Drag the slider to see the transformations we achieve for our clients. The difference is
            always dramatic.
          </p>
        </motion.div>

        {/* Gallery grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 gap-8"
        >
          {transformations.map((t) => (
            <BeforeAfterSlider key={t.title} {...t} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center mt-14"
        >
          <p className="text-gray-500 mb-5 text-lg">
            Ready for a transformation at your property?
          </p>
          <a
            href="#quote"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-700/20 hover:-translate-y-0.5"
          >
            Schedule Your Free Estimate
          </a>
        </motion.div>
      </div>
    </section>
  );
}
