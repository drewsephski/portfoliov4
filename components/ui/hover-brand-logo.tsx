import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';

const techs = [
  { id: 'react',       name: 'React',       icon: 'https://svgl.app/library/react_dark.svg' },
  { id: 'typescript',  name: 'TypeScript',  icon: 'https://svgl.app/library/typescript.svg' },
  { id: 'nextjs',      name: 'Next.js',     icon: 'https://svgl.app/library/nextjs_icon_dark.svg' },
  { id: 'tailwind',    name: 'Tailwind CSS', icon: 'https://svgl.app/library/tailwindcss.svg' },
  { id: 'nodejs',      name: 'Node.js',     icon: 'https://svgl.app/library/nodejs.svg' },
  { id: 'vue',         name: 'Vue',         icon: 'https://svgl.app/library/vue.svg' },
  { id: 'prisma',      name: 'Prisma',      icon: 'https://svgl.app/library/prisma.svg' },
  { id: 'vite',        name: 'Vite',        icon: 'https://svgl.app/library/vite.svg' },
];

export default function HoverBrandLogo() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeTech = techs.find(t => t.id === hoveredId);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-16 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Left: text */}
      <div className="flex-shrink-0 w-full sm:w-auto text-center sm:text-left">
        <p className="text-sm sm:text-base text-muted-foreground font-medium mb-0 tracking-tight">
          Built with
        </p>
        <div className="relative">
          <p
            aria-hidden
            className="text-3xl lg:text-3xl font-bold tracking-tight whitespace-nowrap opacity-0 pointer-events-none select-none leading-none sm:leading-tight"
          >
            modern technologies
          </p>
          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={hoveredId ?? 'default'}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.16, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground leading-none sm:leading-tight tracking-tight whitespace-nowrap"
              >
                {activeTech?.name ?? 'modern technologies'}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Right: icon grid */}
      <div className="grid grid-cols-4 sm:flex sm:flex-wrap items-center justify-center sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto md:mt-6 sm:mt-0">
        {techs.map(({ id, name, icon }) => {
          const isActive = hoveredId === id;
          const isDimmed = hoveredId !== null && !isActive;
          return (
            <button
              key={id}
              aria-label={name}
              className={[
                'flex items-center justify-center p-2.5 sm:p-3 lg:p-3.5 rounded-lg border transition-all duration-200',
                isActive
                  ? 'border-foreground/30 text-foreground bg-foreground/5'
                  : 'border-transparent text-foreground/30 hover:text-foreground/50',
                isDimmed ? 'opacity-40 ' : '',
              ].join(' ')}
              onMouseEnter={() => setHoveredId(id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <Image
                src={icon}
                alt={name}
                width={28}
                height={28}
                className="w-7 h-7 sm:w-6 sm:h-6 object-contain"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
