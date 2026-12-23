import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CinematicLoader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return false;
    try {
      return !sessionStorage.getItem('loader_seen');
    } catch {
      return true;
    }
  });

  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const openTimer = window.setTimeout(() => {
      setOpening(true);
    }, 950);

    const doneTimer = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('loader_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 2000);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <div
          className="fixed inset-0 z-[100] pointer-events-none overflow-hidden flex"
          aria-hidden="true"
        >
          {/* Left Door */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: opening ? '-100%' : '0%' }}
            transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-[#1a090c] border-r border-sky/25 relative"
            style={{
              backgroundImage:
                'linear-gradient(rgba(225,69,79,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(225,69,79,0.08) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Right Door */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: opening ? '100%' : '0%' }}
            transition={{ duration: 0.95, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-[#1a090c] border-l border-sky/25 relative"
            style={{
              backgroundImage:
                'linear-gradient(rgba(225,69,79,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(225,69,79,0.08) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Center Seam & Title */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: opening ? 0 : 1 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="w-[2px] h-24 bg-gradient-to-b from-transparent via-sky to-transparent mb-5 origin-center"
            />
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.35em' }}
              animate={{ opacity: 1, letterSpacing: '0.25em' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-mono text-xs uppercase text-[#ffe4e6]"
            >
              Dinesh Kadel
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="font-mono text-[11px] text-sky mt-1.5"
            >
              Loading Experience...
            </motion.p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CinematicLoader;

