'use client';

import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const testimonials = [
  {
    quote:
      "Influexa didn't run a campaign for us — they built a cultural moment. The ROI was exceptional, but what surprised us most was the authentic resonance with our audience.",
    author: 'Sarah Chen',
    role: 'CMO, Maison Collective',
  },
  {
    quote:
      "Every creator they matched us with felt like they'd grown up with our brand. That level of curation is rare. Our community doubled in 90 days.",
    author: 'James Okafor',
    role: 'VP Marketing, Onyx Sports',
  },
  {
    quote:
      "Working with Influexa changed how I think about brand partnerships. They're not brokers — they're architects. Everything is intentional, nothing is transactional.",
    author: 'Amara Nwosu',
    role: 'Creative Director, Lux & Co.',
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white py-32 md:py-44 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 flex items-center gap-5"
        >
          <div className="w-10 h-px bg-black/25" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-black/35">Client Stories</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease }}
          className="grid md:grid-cols-[180px_1fr] gap-16 md:gap-24"
        >
          {/* Navigation */}
          <div className="flex md:flex-col gap-0">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-4 py-4 md:py-5 border-b-2 md:border-b-0 md:border-l-2 md:pl-5 text-left transition-all duration-500 ${
                  active === i
                    ? 'border-black'
                    : 'border-black/10 hover:border-black/30'
                }`}
              >
                <span
                  className={`text-[10px] tracking-widest transition-colors duration-300 ${
                    active === i ? 'text-black' : 'text-black/30'
                  }`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`hidden md:block text-sm font-light transition-colors duration-300 ${
                    active === i ? 'text-black' : 'text-black/30'
                  }`}
                >
                  {t.author}
                </span>
              </button>
            ))}
          </div>

          {/* Quote */}
          <div className="relative min-h-[260px] md:min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.55, ease }}
              >
                <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl text-black font-light leading-relaxed italic mb-10">
                  &ldquo;{testimonials[active].quote}&rdquo;
                </blockquote>
                <div>
                  <div className="text-sm font-medium text-black tracking-wide">
                    {testimonials[active].author}
                  </div>
                  <div className="text-[10px] text-black/40 tracking-[0.25em] uppercase mt-1">
                    {testimonials[active].role}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
