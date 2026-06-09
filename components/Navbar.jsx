'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const ease = [0.16, 1, 0.3, 1];

const menuItems = [
  { label: 'Talent', href: '#talent' },
  { label: 'Campaigns', href: '#campaigns' },
  { label: 'About', href: '#about' },
  { label: "Let's Connect", href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease, delay: 0.4 }}
        className={`fixed top-5 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between rounded-full border backdrop-blur-xl transition-all duration-700 ${
          scrolled
            ? 'w-[88%] max-w-4xl py-3 px-6 bg-black/95 border-white/[0.08]'
            : 'w-[92%] max-w-5xl py-4 px-8 bg-black/60 border-white/[0.06]'
        }`}
      >
        <div className="hidden md:flex items-center gap-10">
          <NavLink href="#talent">Talent</NavLink>
          <NavLink href="#campaigns">Campaigns</NavLink>
        </div>

        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-serif font-light tracking-[0.45em] text-white text-sm uppercase"
        >
          INFLUEXA
        </Link>

        <div className="hidden md:flex items-center gap-8 ml-auto">
          <NavLink href="#about">About</NavLink>
          <Link
            href="#contact"
            className="text-[10px] tracking-[0.25em] uppercase text-black bg-white px-6 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-300 font-medium"
          >
            Let's Connect
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden ml-auto z-10 flex flex-col justify-center gap-[5px] w-8 h-8"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="block w-6 h-px bg-white origin-center"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="block w-4 h-px bg-white"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            transition={{ duration: 0.35, ease }}
            className="block w-6 h-px bg-white origin-center"
          />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-2">
              {menuItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.05 + i * 0.07, duration: 0.6, ease }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 font-serif font-light text-5xl sm:text-6xl text-white/80 hover:text-white transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="w-px h-16 bg-white/15 mt-10 origin-top"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, children }) {
  return (
    <Link
      href={href}
      className="relative text-[10px] tracking-[0.25em] uppercase text-white/55 hover:text-white transition-colors duration-500 group"
    >
      {children}
      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-white/50 group-hover:w-full transition-all duration-500 ease-out" />
    </Link>
  );
}
