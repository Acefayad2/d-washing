'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Towson, MD',
    rating: 5,
    date: '2 weeks ago',
    text: "D Washing did an incredible job on our driveway and sidewalks. We had years of oil stains and algae buildup that we thought were permanent. After one visit, everything looked brand new. The team was punctual, professional, and thorough. Highly recommend!",
    initials: 'SM',
  },
  {
    name: 'James K.',
    location: 'Parkville, MD',
    rating: 5,
    date: '1 month ago',
    text: "I hired D Washing for my commercial property storefront. They showed up on time, were very professional, and the results were outstanding. Our storefront has never looked this clean. Customers have actually commented on how great it looks. Worth every penny.",
    initials: 'JK',
  },
  {
    name: 'Maria T.',
    location: 'Owings Mills, MD',
    rating: 5,
    date: '3 weeks ago',
    text: "Our deck looked brand new after they were done. I was skeptical at first because the wood was so weathered, but the soft wash treatment worked wonders. The team was careful, thorough, and explained everything they were doing. Five stars!",
    initials: 'MT',
  },
  {
    name: 'David R.',
    location: 'White Marsh, MD',
    rating: 5,
    date: '5 weeks ago',
    text: "Very professional from start to finish. Got a quick response when I requested a quote, they showed up exactly when they said they would, and the house washing exceeded my expectations. The mold and mildew on the siding is completely gone. Will use again.",
    initials: 'DR',
  },
  {
    name: 'Linda C.',
    location: 'Catonsville, MD',
    rating: 5,
    date: '2 months ago',
    text: "Best pressure washing service in Baltimore County, without a doubt. I've tried two other companies before D Washing and nothing compares. They're detail-oriented, careful around windows and plants, and their pricing is fair and transparent. Absolutely satisfied.",
    initials: 'LC',
  },
];

const avatarColors = [
  'bg-blue-600',
  'bg-indigo-600',
  'bg-sky-600',
  'bg-blue-700',
  'bg-violet-600',
];

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(count)].map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-6"
        >
          <span className="inline-block bg-blue-50 text-blue-700 font-semibold text-sm px-4 py-1.5 rounded-full mb-4 border border-blue-100">
            Customer Reviews
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            What Our Customers Say
          </h2>
          <p className="text-gray-500 text-lg">
            Don&apos;t take our word for it — hear from homeowners and businesses across Baltimore.
          </p>
        </motion.div>

        {/* Google Reviews badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-center gap-4 mb-14"
        >
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-6 py-4 shadow-sm">
            {/* Google G logo */}
            <svg viewBox="0 0 24 24" className="w-7 h-7" aria-label="Google">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-gray-900">4.9</span>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Based on 87 Google Reviews</p>
            </div>
            <a
              href="#"
              className="ml-2 text-xs font-semibold text-blue-600 hover:text-blue-700 underline underline-offset-2"
            >
              See all reviews
            </a>
          </div>
        </motion.div>

        {/* Review cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all duration-300"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-blue-100 mb-4" />

              {/* Rating */}
              <StarRow count={review.rating} />

              {/* Review text */}
              <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-6">&ldquo;{review.text}&rdquo;</p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-50">
                <div
                  className={`w-10 h-10 rounded-full ${avatarColors[index % avatarColors.length]} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                  <p className="text-gray-400 text-xs">{review.location} · {review.date}</p>
                </div>
                {/* Verified badge */}
                <div className="ml-auto">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" aria-label="Google verified">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Leave review CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm">
            Had a great experience?{' '}
            <a href="#" className="text-blue-600 hover:underline font-semibold">
              Leave us a Google review
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
