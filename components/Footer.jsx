import Link from 'next/link';

const nav = {
  Agency: ['About', 'Talent', 'Campaigns', 'Process'],
  Connect: ["Let's Talk", 'Instagram', 'LinkedIn', 'Twitter / X'],
};

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/[0.06] py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="font-serif font-light tracking-[0.4em] text-white text-xl uppercase mb-5">
              INFLUEXA
            </div>
            <p className="text-white/25 text-sm leading-relaxed max-w-xs">
              A premium talent management and campaign strategy agency for creators
              and brands that refuse to be ordinary.
            </p>
          </div>

          {Object.entries(nav).map(([category, items]) => (
            <div key={category}>
              <span className="text-[9px] tracking-[0.35em] uppercase text-white/20 mb-6 block">
                {category}
              </span>
              <ul className="space-y-3.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-white/35 hover:text-white/70 transition-colors duration-300"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="text-white/15 text-xs tracking-widest">
            © 2025 Influexa. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-white/15 text-xs hover:text-white/40 transition-colors duration-300 tracking-wide"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
