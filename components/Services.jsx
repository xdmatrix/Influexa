'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1];

const services = [
  {
    num: '01',
    title: ['Talent', 'Management'],
    body: "We don't just manage creators—we architect careers. From brand strategy to deal negotiation, we build ecosystems that amplify their voice and secure their legacy.",
    tags: ['Brand Partnerships', 'Content Strategy', 'Deal Negotiation', 'Career Architecture'],
  },
  {
    num: '02',
    title: ['Campaign', 'Strategy'],
    body: 'We design end-to-end campaigns with intention—matching your brand to voices that move people, in formats that cut through noise, measured by metrics that actually matter.',
    tags: ['Influencer Casting', 'Creative Briefs', 'Performance Analytics', 'Multi-Platform'],
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="about" className="bg-black py-32 md:py-44">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-28 flex items-center gap-5"
        >
          <div className="w-10 h-px bg-white/25" />
          <span className="text-[10px] tracking-[0.4em] uppercase text-white/35">What We Do</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-0">
          {services.map((svc, i) => (
            <motion.div
              key={svc.num}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 + i * 0.2, duration: 1, ease }}
              className={`border-t border-white/10 pt-12 pb-16 ${
                i === 0 ? 'md:pr-16 md:border-r md:border-white/10' : 'md:pl-16'
              }`}
            >
              <span className="text-[10px] text-white/25 tracking-widest mb-8 block">{svc.num}</span>
              <h3 className="font-serif text-5xl md:text-6xl text-white font-light leading-none mb-8">
                {svc.title[0]}
                <br />
                <em>{svc.title[1]}</em>
              </h3>
              <p className="text-white/40 text-[15px] leading-relaxed max-w-sm">{svc.body}</p>
              <div className="mt-10 flex flex-wrap gap-2.5">
                {svc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] tracking-[0.2em] uppercase text-white/25 border border-white/10 px-4 py-2 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
