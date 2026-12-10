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

  useEffect(() => {
    if (!isOpen) {
      setBirthDate('');
      setDateError('');
      setSelectedOption(null);
      setSecurityError('');
    }
  }, [isOpen]);

  const isDateValid = birthDate.trim() === CHIRO_CONFIG.targetBirthDate;
  const isSecurityValid = Boolean(selectedOption?.isCorrect);
  const canEnter = isDateValid && isSecurityValid;

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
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

  const handleQuickUnlock = () => {
    setBirthDate(CHIRO_CONFIG.targetBirthDate);
    setDateError('');
    setSelectedOption(CHIRO_CONFIG.gate.securityOptions[0]);
    setSecurityError('');
    setTimeout(() => {
      onUnlock();
    }, 180);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="black-entrance-gate"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#000000] text-white"
        >
          <div className="mx-auto flex min-h-full w-full max-w-[430px] flex-col justify-between px-5 py-6">
            {/* Top Bar with subtle Quick Unlock */}
            <div className="flex items-center justify-between">
              <span className="border-2 border-[#FACC15] bg-[#FACC15] px-2.5 py-0.5 font-archivo text-[10px] tracking-wider uppercase text-[#111111]">
                RESTRICTED // 21+
              </span>
              <button
                type="button"
                onClick={handleQuickUnlock}
                className="cursor-pointer text-xs font-bold text-[#FACC15]/80 underline decoration-[#FACC15] decoration-2 underline-offset-4 transition hover:text-[#FACC15]"
              >
                {CHIRO_CONFIG.gate.quickUnlockLabel}
              </button>
            </div>

            {/* Massive Ultra-Bold Headline */}
            <div className="my-5">
              <h1 className="font-anton text-[62px] leading-[0.9] tracking-tight text-white">
                STOP.{' '}
                <span className="block text-[#FACC15]">21+ ONLY.</span>
              </h1>
              <p className="mt-3 border-l-4 border-[#FACC15] pl-3 text-sm font-extrabold tracking-wide uppercase text-white/90">
                {CHIRO_CONFIG.gate.subtext}
              </p>
            </div>

            {/* Fast 2-Step Check Form */}
            <form onSubmit={handleEnter} className="space-y-4 pb-2">
              {/* Step 01: Birthdate */}
              <div className="border-2 border-[#FFFBEB] bg-[#111111] p-4 brutal-shadow-yellow">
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
                  className="mt-2 w-full border-2 border-[#111111] bg-[#FFFBEB] px-3 py-2.5 text-sm font-extrabold text-[#111111] outline-none focus:border-[#FACC15]"
                />
                {dateError && (
                  <p className="mt-2 text-xs font-extrabold text-[#FF4D4D]">
                    {dateError}
                  </p>
                )}
              </div>

              {/* Step 02: Favorite Person */}
              <div className="border-2 border-[#FFFBEB] bg-[#111111] p-4 brutal-shadow-cream">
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
                        onClick={() => {
                          setSelectedOption(opt);
                          setSecurityError('');
                        }}
                        className={`w-full cursor-pointer border-2 px-3.5 py-2.5 text-left text-xs font-extrabold transition-all active:translate-y-[1px] ${
                          isPicked
                            ? opt.isCorrect
                              ? 'border-[#111111] bg-[#FACC15] text-[#111111]'
                              : 'border-[#FF4D4D] bg-[#FF4D4D] text-[#111111]'
                            : 'border-white/30 bg-black text-white hover:border-[#FACC15]'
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
                className={`w-full cursor-pointer border-2 border-[#111111] py-4 font-archivo text-base tracking-wide uppercase transition-all active:translate-x-[2px] active:translate-y-[2px] ${
                  canEnter
                    ? 'bg-[#FACC15] text-[#111111] brutal-shadow-cream hover:bg-[#FDE047]'
                    : 'bg-[#FFFBEB] text-[#111111] brutal-shadow-yellow hover:bg-[#FACC15]'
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
