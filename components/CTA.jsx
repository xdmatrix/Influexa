'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

export default function CTA() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="contact" className="bg-black py-44 md:py-60 relative overflow-hidden">
      {/* Subtle dot grid */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-8 flex items-center justify-center gap-4"
        >
          <div className="w-8 h-px bg-white/20" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/25">Ready to Begin</span>
          <div className="w-8 h-px bg-white/20" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 0.1, ease }}
          className="font-serif font-light text-white leading-tight mb-10"
          style={{ fontSize: 'clamp(2.8rem, 8vw, 6.5rem)' }}
        >
          Let&apos;s build something{' '}
          <em>remarkable.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.25, ease }}
          className="text-white/35 text-lg font-light max-w-md mx-auto mb-14 leading-relaxed"
        >
          We work with a selective roster of brands and creators. If you&apos;re serious
          about growth, we want to hear from you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.38, ease }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="mailto:hello@influexa.com"
            className="px-10 py-4 bg-white text-black text-[11px] tracking-[0.25em] uppercase font-medium rounded-full hover:bg-white/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Start Campaign
          </a>
          <a
            href="#talent"
            className="px-10 py-4 border border-white/20 text-white text-[11px] tracking-[0.25em] uppercase font-light rounded-full hover:border-white/50 hover:bg-white/5 transition-all duration-300"
          >
            Explore Talent
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-20 text-white/15 text-xs tracking-[0.3em]"
        >
          hello@influexa.com
        </motion.div>
      </div>
    </section>
  );
}
