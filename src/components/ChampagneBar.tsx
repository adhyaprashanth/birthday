import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, X } from 'lucide-react';
import { CHIRO_CONFIG, type ChampagneBottle } from '../data/chiroConfig';

interface ChampagneBarProps {
  onBottlePopped: (overflowTrigger: number) => void;
  onResetParty: () => void;
  partyMode: boolean;
}

const BottleSvg: React.FC<{
  bottle: ChampagneBottle;
  isPopped: boolean;
  isShaking: boolean;
}> = ({ bottle, isPopped, isShaking }) => {
  return (
    <div className="relative flex flex-col items-center">
      {/* Animated flying cork on pop */}
      <AnimatePresence>
        {isPopped && (
          <motion.div
            initial={{ y: 8, x: 0, rotate: 0, opacity: 1, scale: 1 }}
            animate={{ y: -95, x: 24, rotate: 52, opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 z-20"
          >
            <svg width="16" height="22" viewBox="0 0 16 22" fill="none">
              <rect
                x="3"
                y="2"
                width="10"
                height="16"
                rx="3"
                fill="#FACC15"
                stroke="#111111"
                strokeWidth="2"
              />
              <path d="M3 8H13" stroke="#111111" strokeWidth="1.5" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fizz spray from neck when shaking */}
      <AnimatePresence>
        {isShaking && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1.25 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute -top-5 z-10 text-xl"
          >
            🫧
          </motion.div>
        )}
      </AnimatePresence>

      <motion.svg
        width="68"
        height="164"
        viewBox="0 0 68 164"
        fill="none"
        animate={
          isShaking
            ? {
                y: [-2, -16, -14, -18, -12],
                rotate: [0, -7, 7, -6, 5, 0],
              }
            : isPopped
              ? { y: -4, rotate: 0 }
              : { y: 0, rotate: 0 }
        }
        transition={{ duration: 0.52, ease: 'easeInOut' }}
        className="drop-shadow-[3px_3px_0px_#111111]"
      >
        {/* Cork */}
        {!isPopped && (
          <rect
            x="28"
            y="3"
            width="12"
            height="10"
            rx="2.5"
            fill="#FACC15"
            stroke="#111111"
            strokeWidth="2"
          />
        )}

        {/* Foil Neck */}
        <path
          d="M27 12 C27 10 41 10 41 12 L43 44 L25 44 Z"
          fill={bottle.foilColor}
          stroke="#111111"
          strokeWidth="2"
        />
        <rect
          x="24"
          y="40"
          width="20"
          height="5"
          rx="1"
          fill="#FFFBEB"
          stroke="#111111"
          strokeWidth="1.8"
        />

        {/* Bottle Body */}
        <path
          d="M25 45 C25 56 12 64 12 80 L12 152 C12 157 16 160 22 160 L46 160 C52 160 56 157 56 152 L56 80 C56 64 43 56 43 45 Z"
          fill={bottle.glassColor}
          stroke="#111111"
          strokeWidth="2"
        />

        {/* Highlight */}
        <path
          d="M18 82 L18 148"
          stroke="rgba(255, 251, 235, 0.35)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Pop-Art Label */}
        <rect
          x="15"
          y="84"
          width="38"
          height="54"
          rx="2"
          fill={bottle.labelBg}
          stroke="#111111"
          strokeWidth="1.8"
        />
        <rect x="15" y="84" width="38" height="10" fill={bottle.accentColor} />
        <line
          x1="15"
          y1="94"
          x2="53"
          y2="94"
          stroke="#111111"
          strokeWidth="1.5"
        />

        <text
          x="34"
          y="91.5"
          textAnchor="middle"
          fill="#FFFBEB"
          fontSize="6.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          NO. {bottle.number}
        </text>

        <text
          x="34"
          y="112"
          textAnchor="middle"
          fill={bottle.labelInk}
          fontSize="4.5"
          fontWeight="800"
          letterSpacing="-0.15"
          fontFamily="Archivo Black, sans-serif"
        >
          {bottle.shortLabel}
        </text>

        <text
          x="34"
          y="128"
          textAnchor="middle"
          fill={bottle.accentColor}
          fontSize="5.5"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {bottle.vintage}
        </text>
      </motion.svg>
    </div>
  );
};

export const ChampagneBar: React.FC<ChampagneBarProps> = ({
  onBottlePopped,
  onResetParty,
  partyMode,
}) => {
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [activeBottle, setActiveBottle] = useState<ChampagneBottle | null>(null);
  const [overflowCount, setOverflowCount] = useState(0);

  const bottles = CHIRO_CONFIG.bar.bottles;

  const fireChampagneConfetti = () => {
    const colors = ['#FACC15', '#FF4D4D', '#FFFBEB', '#38BDF8', '#A3E635'];
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.6 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0.1, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 0.9, y: 0.65 },
        colors,
      });
    }, 180);
  };

  const handleTapBottle = (bottle: ChampagneBottle) => {
    const alreadyPopped = poppedIds.includes(bottle.id);
    if (alreadyPopped) {
      setActiveBottle(bottle);
      return;
    }

    if (shakingId) return;
    setShakingId(bottle.id);

    setTimeout(() => {
      setShakingId(null);
      setPoppedIds((prev) => (prev.includes(bottle.id) ? prev : [...prev, bottle.id]));
      const nextTrigger = overflowCount + 1;
      setOverflowCount(nextTrigger);
      onBottlePopped(nextTrigger);
      fireChampagneConfetti();

      setTimeout(() => {
        setActiveBottle(bottle);
      }, 420);
    }, 540);
  };

  const handleReset = () => {
    setPoppedIds([]);
    setShakingId(null);
    setActiveBottle(null);
    onResetParty();
  };

  return (
    <section
      id="champagne-bar"
      className="relative z-10 min-h-screen w-full bg-[#3B2316] text-[#FFFBEB]"
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col justify-between px-5 py-8">
        <div>
          {/* Party Mode Kinetic Banner */}
          <AnimatePresence>
            {partyMode && (
              <motion.div
                initial={{ opacity: 0, y: -14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="mb-5 border-2 border-[#111111] bg-[#FACC15] p-3.5 text-center text-[#111111] brutal-shadow"
              >
                <motion.div
                  animate={{ scale: [1, 1.04, 1] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  className="font-anton text-3xl tracking-wide"
                >
                  {CHIRO_CONFIG.bar.partyModeBanner}
                </motion.div>
                <p className="mt-0.5 font-archivo text-[10px] tracking-widest uppercase text-[#111111]">
                  {CHIRO_CONFIG.bar.partyModeSub} • {poppedIds.length}/
                  {bottles.length} POPPED
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bar Header Card */}
          <div className="border-2 border-[#111111] bg-[#FFFBEB] p-5 text-[#111111] brutal-shadow">
            <div className="flex items-center justify-between border-b-2 border-[#111111] pb-2.5">
              <span className="font-archivo text-[10px] tracking-wider uppercase text-[#FF4D4D]">
                {CHIRO_CONFIG.bar.eyebrow}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1 border-2 border-[#111111] bg-[#FACC15] px-2.5 py-1 font-archivo text-[10px] uppercase text-[#111111] transition hover:bg-[#FF4D4D] hover:text-[#FFFBEB]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{CHIRO_CONFIG.bar.resetBarLabel}</span>
              </button>
            </div>

            <h2 className="font-anton mt-3 text-[40px] leading-[0.94] tracking-tight text-[#111111]">
              {CHIRO_CONFIG.bar.title}
            </h2>
            <p className="mt-2 text-xs font-bold leading-relaxed text-[#111111]/85">
              {CHIRO_CONFIG.bar.subtitle}
            </p>
          </div>

          {/* Illustrated Wooden & Brass Bar Counter Shelf */}
          <div className="mt-6">
            <div className="relative border-2 border-[#111111] bg-[#5C3A21] px-2 pt-7 pb-0 brutal-shadow">
              {/* Top Brass Rail */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-2 border-b-2 border-[#111111] bg-[#FACC15]" />

              {/* 4 Champagne Bottles Lined Up */}
              <div className="grid grid-cols-4 items-end gap-1 px-1">
                {bottles.map((bottle) => {
                  const isPopped = poppedIds.includes(bottle.id);
                  const isShaking = shakingId === bottle.id;

                  return (
                    <button
                      key={bottle.id}
                      type="button"
                      onClick={() => handleTapBottle(bottle)}
                      className="group relative flex cursor-pointer flex-col items-center pb-2 focus:outline-none active:scale-95"
                      aria-label={`Pop ${bottle.name}`}
                    >
                      {isPopped && (
                        <span className="mb-1 border-2 border-[#111111] bg-[#FACC15] px-1.5 py-0.5 font-archivo text-[8px] text-[#111111]">
                          {CHIRO_CONFIG.bar.poppedBadge}
                        </span>
                      )}
                      <BottleSvg
                        bottle={bottle}
                        isPopped={isPopped}
                        isShaking={isShaking}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Wooden Counter Plank + Brass Trim */}
              <div className="relative -mx-2 border-t-2 border-[#111111] bg-[#8B5A2B] px-2.5 py-2.5">
                <div className="absolute inset-x-0 top-0 h-[4px] border-b border-[#111111] bg-[#FACC15]" />
                <div className="grid grid-cols-4 gap-1 text-center">
                  {bottles.map((bottle) => {
                    const isPopped = poppedIds.includes(bottle.id);
                    return (
                      <div key={bottle.id} className="leading-tight">
                        <span
                          className={`font-archivo text-[8px] tracking-tight ${
                            isPopped ? 'text-[#FACC15]' : 'text-[#FFFBEB]'
                          }`}
                        >
                          {bottle.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Shelf Brackets */}
            <div className="mx-6 flex justify-between">
              <div className="h-3.5 w-6 border-x-2 border-b-2 border-[#111111] bg-[#23140B]" />
              <div className="h-3.5 w-6 border-x-2 border-b-2 border-[#111111] bg-[#23140B]" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 border-t-2 border-[#FFFBEB]/20 pt-4 text-center text-[10px] font-extrabold tracking-wider uppercase text-[#FFFBEB]/70">
          {CHIRO_CONFIG.footerNote}
        </footer>
      </div>

      {/* Pop-Art Toast & IRL Dare Modal */}
      <AnimatePresence>
        {activeBottle && (
          <motion.div
            key="pop-toast-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBottle(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4"
          >
            <motion.div
              key="pop-toast-card"
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[390px] border-2 border-[#111111] bg-[#FFFBEB] p-6 text-[#111111] brutal-shadow"
            >
              <button
                type="button"
                onClick={() => setActiveBottle(null)}
                aria-label="Close toast modal"
                className="absolute right-3.5 top-3.5 flex h-8 w-8 cursor-pointer items-center justify-center border-2 border-[#111111] bg-[#FF4D4D] text-[#FFFBEB] transition hover:bg-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="inline-block border-2 border-[#111111] bg-[#FACC15] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
                {activeBottle.name} • {activeBottle.vintage}
              </div>

              <h3 className="font-anton mt-3 text-3xl leading-none text-[#111111]">
                {activeBottle.toastHeadline}
              </h3>

              <p className="mt-3 text-xs font-bold leading-relaxed text-[#111111]/85">
                {activeBottle.toastBody}
              </p>

              <div className="mt-4 border-2 border-[#111111] bg-[#38BDF8] p-3.5 brutal-shadow-sm">
                <p className="text-xs font-extrabold leading-relaxed text-[#111111]">
                  {activeBottle.irlDareOrReward}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveBottle(null)}
                className="mt-5 w-full cursor-pointer border-2 border-[#111111] bg-[#111111] py-3.5 font-archivo text-sm tracking-wide uppercase text-[#FACC15] transition hover:bg-[#FF4D4D] hover:text-[#111111] active:translate-y-[1px]"
              >
                CLINK &amp; CONTINUE 🍾
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
