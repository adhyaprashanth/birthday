import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHIRO_CONFIG, type GateSecurityOption } from '../data/chiroConfig';

interface BlackEntranceGateProps {
  isOpen: boolean;
  onUnlock: () => void;
}

export const BlackEntranceGate: React.FC<BlackEntranceGateProps> = ({
  isOpen,
  onUnlock,
}) => {
  const [birthDate, setBirthDate] = useState('');
  const [dateError, setDateError] = useState('');
  const [selectedOption, setSelectedOption] = useState<GateSecurityOption | null>(
    null
  );
  const [securityError, setSecurityError] = useState('');
  const [blockSecondsLeft, setBlockSecondsLeft] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setBirthDate('');
      setDateError('');
      setSelectedOption(null);
      setSecurityError('');
      setBlockSecondsLeft(0);
    }
  }, [isOpen]);

  // 5-second fake lockout countdown when he picks "My other gfs"
  useEffect(() => {
    if (blockSecondsLeft <= 0) return;
    const timer = window.setTimeout(() => {
      setBlockSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [blockSecondsLeft]);

  const isDateValid = birthDate.trim() === CHIRO_CONFIG.targetBirthDate;
  const isSecurityValid = Boolean(selectedOption?.isCorrect);
  const canEnter = isDateValid && isSecurityValid;

  const handleOptionClick = (opt: GateSecurityOption) => {
    setSelectedOption(opt);
    setSecurityError('');
    if (opt.isBlockTrap) {
      setBlockSecondsLeft(5);
    }
  };

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    if (blockSecondsLeft > 0) return;

    if (!isDateValid) {
      setDateError(CHIRO_CONFIG.gate.birthDateError);
      return;
    }
    if (!isSecurityValid) {
      setSecurityError('PICK THE RIGHT ANSWER TO ENTER!');
      return;
    }
    onUnlock();
  };

  const handleTestUnlock = () => {
    setBirthDate(CHIRO_CONFIG.targetBirthDate);
    setDateError('');
    setSelectedOption(CHIRO_CONFIG.gate.securityOptions[0]);
    setSecurityError('');
    setBlockSecondsLeft(0);
    setTimeout(() => {
      onUnlock();
    }, 180);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="yellow-entrance-gate"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#FACC15] text-[#111111]"
        >
          {/* 5-Second Fake Block Overlay */}
          <AnimatePresence>
            {blockSecondsLeft > 0 && (
              <motion.div
                key="fake-block-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#000000] px-6 text-center text-white"
              >
                <div className="brutal-border w-full max-w-[360px] border-[#FF4D4D] bg-[#111111] p-6 brutal-shadow-yellow">
                  <span className="inline-block bg-[#FF4D4D] px-3 py-1 font-archivo text-xs uppercase text-white">
                    🚨 ACCESS BLOCKED 🚨
                  </span>
                  <h2 className="font-anton mt-4 text-5xl leading-none text-[#FACC15]">
                    EXCUSE ME?!
                  </h2>
                  <p className="mt-3 text-sm font-extrabold text-white">
                    Wrong answer, Chiro. You are temporarily blocked from your own
                    21st birthday website.
                  </p>
                  <div className="mt-5 font-anton text-6xl text-[#FF4D4D]">
                    {blockSecondsLeft}s
                  </div>
                  <p className="mt-1 font-archivo text-[10px] tracking-widest uppercase text-white/70">
                    RETHINK YOUR CHOICES...
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mx-auto flex min-h-full w-full max-w-[430px] flex-col justify-between px-5 py-6">
            {/* Top Bar with subtle Quick Unlock */}
            <div className="flex items-center justify-between">
              <span className="border-2 border-[#111111] bg-[#111111] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#FFFFFF]">
                RESTRICTED // 21+
              </span>
              <button
                type="button"
                onClick={handleTestUnlock}
                className="cursor-pointer text-xs font-extrabold text-[#111111] underline decoration-[#111111] decoration-2 underline-offset-4 transition hover:text-[#FFFFFF]"
              >
                {CHIRO_CONFIG.gate.quickUnlockLabel}
              </button>
            </div>

            {/* Massive Ultra-Bold Black & White Display Headline */}
            <div className="my-5">
              <h1 className="font-anton text-[62px] leading-[0.9] tracking-tight text-[#111111]">
                STOP.{' '}
                <span className="block text-[#FFFFFF] drop-shadow-[3px_3px_0px_#111111]">
                  21+ ONLY.
                </span>
              </h1>
              <p className="mt-3 border-l-4 border-[#111111] pl-3 text-sm font-extrabold tracking-wide uppercase text-[#111111]">
                {CHIRO_CONFIG.gate.subtext}
              </p>
            </div>

            {/* Fast 2-Step Check Form */}
            <form onSubmit={handleEnter} className="space-y-4 pb-2">
              {/* Step 01: Birthdate */}
              <div className="brutal-border bg-[#111111] p-4 text-white brutal-shadow-cream">
                <label
                  htmlFor="gate-birthdate"
                  className="block font-archivo text-[11px] tracking-wider uppercase text-[#FACC15]"
                >
                  {CHIRO_CONFIG.gate.birthDateLabel}
                </label>
                <input
                  id="gate-birthdate"
                  type="date"
                  value={birthDate}
                  onChange={(e) => {
                    setBirthDate(e.target.value);
                    setDateError('');
                  }}
                  className="mt-2 w-full border-2 border-[#FFFBEB] bg-[#FFFFFF] px-3 py-2.5 text-sm font-extrabold text-[#111111] outline-none focus:border-[#FACC15]"
                />
                {dateError && (
                  <p className="mt-2 text-xs font-extrabold text-[#FF4D4D]">
                    {dateError}
                  </p>
                )}
              </div>

              {/* Step 02: Favorite Person */}
              <div className="brutal-border bg-[#111111] p-4 text-white brutal-shadow-cream">
                <span className="block font-archivo text-[11px] tracking-wider uppercase text-[#FACC15]">
                  {CHIRO_CONFIG.gate.securityLabel}
                </span>
                <p className="mt-1.5 text-base font-extrabold leading-snug text-white">
                  {CHIRO_CONFIG.gate.securityQuestion}
                </p>

                <div className="mt-3 space-y-2">
                  {CHIRO_CONFIG.gate.securityOptions.map((opt) => {
                    const isPicked = selectedOption?.id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleOptionClick(opt)}
                        className={`w-full cursor-pointer border-2 px-3.5 py-2.5 text-left text-xs font-extrabold transition-all active:translate-y-[1px] ${
                          isPicked
                            ? opt.isCorrect
                              ? 'border-[#111111] bg-[#FACC15] text-[#111111]'
                              : 'border-[#FF4D4D] bg-[#FF4D4D] text-[#FFFFFF]'
                            : 'border-white/35 bg-black text-white hover:border-[#FACC15]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {selectedOption && (
                  <p
                    className={`mt-2.5 text-xs font-extrabold ${
                      selectedOption.isCorrect ? 'text-[#FACC15]' : 'text-[#FF4D4D]'
                    }`}
                  >
                    {selectedOption.response}
                  </p>
                )}
                {securityError && !selectedOption && (
                  <p className="mt-2.5 text-xs font-extrabold text-[#FF4D4D]">
                    {securityError}
                  </p>
                )}
              </div>

              {/* Bold Tactile Enter Button */}
              <button
                type="submit"
                className={`brutal-border w-full cursor-pointer py-4 font-archivo text-base tracking-wide uppercase transition-all active:translate-x-[2px] active:translate-y-[2px] ${
                  canEnter
                    ? 'bg-[#FFFFFF] text-[#111111] brutal-shadow hover:bg-[#111111] hover:text-[#FFFFFF]'
                    : 'bg-[#111111] text-[#FFFFFF] brutal-shadow-cream hover:bg-[#FFFFFF] hover:text-[#111111]'
                }`}
              >
                {CHIRO_CONFIG.gate.enterButtonText}
              </button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
