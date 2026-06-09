'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '200+', label: 'Managed Creators' },
  { value: '50M+', label: 'Monthly Reach' },
  { value: '$12M+', label: 'Campaign Revenue' },
  { value: '98%', label: 'Client Retention' },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white py-20 md:py-24" id="campaigns">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="font-serif text-5xl md:text-6xl text-black font-light leading-none">
                {s.value}
              </div>
              <div className="mt-3 text-[10px] tracking-[0.25em] uppercase text-black/35 font-light">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
