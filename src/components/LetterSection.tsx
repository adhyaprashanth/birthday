import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MailOpen } from 'lucide-react';
import { CHIRO_CONFIG } from '../data/chiroConfig';

export const LetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter-section"
      className="relative z-10 w-full border-b-[2.5px] border-[#111111] bg-[#2D1635] text-[#111111]"
    >
      <div className="mx-auto flex w-full max-w-[430px] flex-col px-4 py-8">
        {/* Header Card */}
        <div className="brutal-border bg-[#FFFBEB] p-5 brutal-shadow">
          <span className="brutal-border inline-block bg-[#FACC15] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
            {CHIRO_CONFIG.letter.eyebrow}
          </span>
          <h2 className="font-anton mt-3 text-[40px] leading-[0.94] tracking-tight text-[#111111]">
            {CHIRO_CONFIG.letter.title}
          </h2>
          <p className="mt-2 text-xs font-bold leading-relaxed text-[#111111]/85">
            {CHIRO_CONFIG.letter.subtitle}
          </p>
        </div>

        {/* Interactive Envelope / Opened Letter */}
        <div className="mt-6 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="closed-envelope"
                type="button"
                onClick={() => setIsOpen(true)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -12 }}
                whileTap={{ scale: 0.97 }}
                className="group relative w-full cursor-pointer text-left focus:outline-none"
                aria-label="Tap envelope to open letter"
              >
                {/* Envelope Body */}
                <div className="brutal-border relative h-[220px] w-full overflow-hidden bg-[#FFFBEB] brutal-shadow">
                  {/* Diagonal Envelope Fold Lines */}
                  <svg
                    viewBox="0 0 400 220"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Left & Right side flaps */}
                    <polygon
                      points="0,0 200,125 0,220"
                      fill="#F5EED8"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    <polygon
                      points="400,0 200,125 400,220"
                      fill="#F5EED8"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    {/* Bottom flap */}
                    <polygon
                      points="0,220 200,110 400,220"
                      fill="#EFE4C4"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    {/* Top triangular flap */}
                    <polygon
                      points="0,0 400,0 200,128"
                      fill="#FFFBEB"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                  </svg>

                  {/* Wax Seal in Center */}
                  <div className="absolute left-1/2 top-[116px] z-10 -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      animate={{ scale: [1, 1.08, 1] }}
                      transition={{
                        repeat: Infinity,
                        duration: 2,
                        ease: 'easeInOut',
                      }}
                      className="brutal-border flex h-14 w-14 items-center justify-center rounded-full bg-[#E11D48] font-anton text-xl text-[#FFFBEB] brutal-shadow-sm"
                    >
                      21
                    </motion.div>
                  </div>

                  {/* Bottom Tap Hint */}
                  <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center">
                    <span className="brutal-border inline-flex items-center gap-1.5 bg-[#FACC15] px-3 py-1 font-archivo text-[10px] uppercase text-[#111111]">
                      <Mail className="h-3 w-3" />
                      <span>{CHIRO_CONFIG.letter.tapToOpenLabel}</span>
                    </span>
                  </div>
                </div>
              </motion.button>
            ) : (
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="brutal-border w-full bg-[#FFFBEB] p-6 text-[#111111] brutal-shadow"
              >
                <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2.5">
                  <span className="inline-flex items-center gap-1.5 font-archivo text-[10px] uppercase text-[#E11D48]">
                    <MailOpen className="h-3.5 w-3.5" />
                    <span>OPENED // FOR CHIRO</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="brutal-border cursor-pointer bg-[#FACC15] px-2.5 py-1 font-archivo text-[9px] uppercase text-[#111111] transition hover:bg-[#111111] hover:text-[#FACC15]"
                  >
                    {CHIRO_CONFIG.letter.foldBackLabel}
                  </button>
                </div>

                <h3 className="font-anton mt-4 text-3xl text-[#111111]">
                  {CHIRO_CONFIG.letter.greeting}
                </h3>

                <div className="mt-3 space-y-3 text-sm font-bold leading-relaxed text-[#111111]/90">
                  {CHIRO_CONFIG.letter.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="mt-5 border-t-2 border-[#111111]/20 pt-3 whitespace-pre-line font-archivo text-xs text-[#111111]">
                  {CHIRO_CONFIG.letter.signOff}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Next Section Link -> Cake & Voice Note */}
        <div className="mt-7 text-center">
          <a
            href="#cake-voice-section"
            className="brutal-border inline-block bg-[#FACC15] px-4 py-1.5 font-archivo text-[11px] tracking-wider uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#FFFBEB]"
          >
            {CHIRO_CONFIG.letter.scrollPrompt}
          </a>
        </div>
      </div>
    </section>
  );
};
