'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { pageAnchors } from '@/config/site';
import { cn } from '@/lib/cn';

interface HeaderShellProps {
  children: React.ReactNode;
}

/** Fundo de vidro ao rolar, esconde ao descer rápido e marca a âncora ativa no menu. */
export const HeaderShell = ({ children }: HeaderShellProps) => {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsScrolled(latest > 24);
    setIsHidden(latest > 640 && latest > previous + 4);
  });

  useActiveAnchor();

  return (
    <motion.header
      animate={{ y: isHidden ? -96 : 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b pt-[env(safe-area-inset-top,0px)] transition-[background-color,border-color,backdrop-filter] duration-500',
        isScrolled ? 'border-line bg-ink/75 backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-transparent',
      )}
    >
      {children}
    </motion.header>
  );
};

const useActiveAnchor = () => {
  useEffect(() => {
    const links = document.querySelectorAll<HTMLAnchorElement>('[data-anchor]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.setAttribute('data-active', String(link.dataset.anchor === entry.target.id)));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    pageAnchors.forEach((anchor) => {
      const section = document.getElementById(anchor.id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
};
