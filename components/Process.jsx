'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We begin by understanding your brand deeply — its identity, goals, audience, and the story you want to tell in the world.',
  },
  {
    num: '02',
    title: 'Curation',
    desc: 'We identify and vet creators whose audiences, values, and aesthetic genuinely align with your brand narrative.',
  },
  {
    num: '03',
    title: 'Strategy',
    desc: 'We architect the campaign from the ground up — platforms, formats, content pillars, and messaging frameworks.',
  },
  {
    num: '04',
    title: 'Execution',
    desc: 'Our team manages every detail from brief to delivery, ensuring each piece of content exceeds expectations.',
  },
  {
    num: '05',
    title: 'Growth',
    desc: 'We analyze performance signals and scale what works, building compounding brand equity over time.',
  },
];

export default function Process() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-black py-32 md:py-44">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 flex items-center gap-5"
        >
          <div className="w-10 h-px bg-white/25" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/35">How We Work</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease }}
          className="font-serif font-light text-white leading-tight mb-24 max-w-2xl"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
        >
          Our process is{' '}
          <em>deliberate,</em>
          <br />
          never formulaic.
        </motion.h2>

        <div>
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -16 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.08 + i * 0.09, duration: 0.8, ease }}
              className="group border-t border-white/8 py-8 md:py-10 grid grid-cols-[2.5rem_1fr] md:grid-cols-[2.5rem_1fr_1fr] gap-6 md:gap-12 -mx-6 px-6 hover:bg-white/[0.02] transition-colors duration-500"
            >
              <span className="text-[10px] text-white/25 tracking-widest pt-0.5">{step.num}</span>
              <h4 className="font-serif text-2xl md:text-3xl text-white/75 font-light group-hover:text-white transition-colors duration-400">
                {step.title}
              </h4>
              <p className="col-span-2 md:col-span-1 text-white/30 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
          <div className="border-t border-white/8" />
        </div>
      </div>
    </section>
  );
}
