import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 px-6 md:px-12 mt-auto border-t border-gray-200/50 dark:border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 tracking-widest uppercase">
            © {new Date().getFullYear()} Amisha Jha. All rights reserved.
          </p>

          <div className="flex items-center space-x-8">
            <a
              href="https://www.linkedin.com/in/amisha-jhaa/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-widest text-gray-500 hover:text-lux-gold transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-gray-200/40 dark:border-white/5 flex justify-center">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gray-400 dark:text-gray-500 flex items-center gap-1.5">
            <span>Designed by</span>
            <a
              href="https://www.siddharthjha.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-serif italic normal-case tracking-normal text-sm text-lux-black dark:text-lux-cream hover:text-lux-gold dark:hover:text-lux-gold transition-colors border-b border-lux-gold/40 hover:border-lux-gold leading-none pb-0.5"
            >
              Sid
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
