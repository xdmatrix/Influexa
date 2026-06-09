'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    num: '01',
    title: 'The Midnight Collection',
    category: 'Fashion × Lifestyle',
    result: '42M impressions · 8× ROAS',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '02',
    title: 'Sound & Vision',
    category: 'Music × Culture',
    result: '15M streams · 320K new subscribers',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
  },
  {
    num: '03',
    title: 'The Wild Campaign',
    category: 'Adventure × Sports',
    result: '28M views · $2.4M in attributed sales',
    image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Work() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} id="talent" className="bg-white py-32 md:py-44">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-10 h-px bg-black/25" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-black/35">Selected Work</span>
          </div>
          <button className="text-[10px] tracking-[0.25em] uppercase text-black/40 hover:text-black border-b border-black/20 hover:border-black pb-0.5 transition-all duration-300">
            View All
          </button>
        </div>

        <div>
          {projects.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: i * 0.12, duration: 0.8 }}
              className="group border-t border-black/8 py-10 md:py-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-10 cursor-pointer hover:bg-black/[0.015] transition-colors duration-500 -mx-6 px-6"
            >
              <span className="text-[10px] text-black/25 tracking-widest w-8 shrink-0">{p.num}</span>

              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-3xl md:text-4xl text-black font-light group-hover:italic transition-all duration-500 ease-out">
                  {p.title}
                </h3>
                <span className="text-[10px] tracking-[0.2em] uppercase text-black/35 mt-2 block">
                  {p.category}
                </span>
              </div>

              <div className="text-sm text-black/35 md:text-right shrink-0 md:max-w-[220px]">
                {p.result}
              </div>

              <div className="relative w-full md:w-24 h-16 overflow-hidden rounded shrink-0 bg-black/5">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              <div className="hidden md:flex shrink-0 items-center justify-center w-8 h-8 rounded-full border border-black/15 group-hover:border-black group-hover:bg-black transition-all duration-300">
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="text-black group-hover:text-white transition-colors duration-300"
                >
                  <path
                    d="M2 6h8M6 2l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-black/8" />
        </div>
      </div>
    </section>
  );
}
