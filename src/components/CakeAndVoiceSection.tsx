import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, Mic, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { CHIRO_CONFIG } from '../data/chiroConfig';

export const CakeAndVoiceSection: React.FC = () => {
  // Voice Note Player State
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioMissing, setAudioMissing] = useState(false);

  // Cake & Mic Blow State
  const [candlesLit, setCandlesLit] = useState(true);
  const [micListening, setMicListening] = useState(false);
  const [micError, setMicError] = useState('');
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopMic = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setMicListening(false);
  };

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, []);

  const blowOutCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    stopMic();

    confetti({
      particleCount: 85,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#FACC15', '#FF4D8D', '#FFFBEB', '#38BDF8', '#A3E635'],
    });
  };

  const handleEnableMic = async () => {
    if (!candlesLit) return;
    setMicError('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError('Mic not supported in this browser—use the tap button below!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicListening(true);

      let blowFrames = 0;
      const checkBlow = () => {
        analyser.getByteFrequencyData(dataArray);
        // Check low-to-mid frequency energy typical of blowing into a mic
        let sum = 0;
        const bins = Math.min(24, dataArray.length);
        for (let i = 0; i < bins; i++) {
          sum += dataArray[i];
        }
        const avg = sum / bins;

        if (avg > 62) {
          blowFrames += 1;
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
        }

        if (blowFrames >= 8) {
          blowOutCandles();
          return;
        }

        rafRef.current = requestAnimationFrame(checkBlow);
      };

      rafRef.current = requestAnimationFrame(checkBlow);
    } catch {
      setMicError('Mic permission denied—tap "Tap to Blow Candles" below!');
      stopMic();
    }
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setMicError('');
  };

  // Audio player handlers
  const togglePlayAudio = async () => {
    const audio = audioRef.current;
    if (!audio || audioMissing) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setAudioMissing(true);
      }
    }
  };

  const formatTime = (sec: number) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const progressPct =
    audioDuration > 0 ? Math.min((audioProgress / audioDuration) * 100, 100) : 0;

  return (
    <section
      id="cake-voice-section"
      className="relative z-10 w-full border-b-[2.5px] border-[#111111] bg-[#5E1232] text-[#111111]"
    >
      <div className="mx-auto flex w-full max-w-[430px] flex-col px-4 py-8">
        {/* Section Eyebrow & Title */}
        <div className="mb-5 text-center">
          <span className="brutal-border inline-block bg-[#FFFBEB] px-3 py-1 font-archivo text-[10px] tracking-wider uppercase text-[#111111] brutal-shadow-sm">
            {CHIRO_CONFIG.voiceAndCake.eyebrow}
          </span>
          <h2 className="font-anton mt-3 text-[44px] leading-[0.92] tracking-tight text-[#FFFBEB] drop-shadow-[3px_3px_0px_#111111]">
            {CHIRO_CONFIG.voiceAndCake.title}
          </h2>
        </div>

        {/* PART 1: Retro-Cassette HBD Voice Note Player */}
        <div className="brutal-border bg-[#FFFBEB] p-4 brutal-shadow">
          <audio
            ref={audioRef}
            src={CHIRO_CONFIG.voiceAndCake.voiceNotePath}
            preload="metadata"
            onLoadedMetadata={(e) =>
              setAudioDuration(e.currentTarget.duration || 0)
            }
            onTimeUpdate={(e) =>
              setAudioProgress(e.currentTarget.currentTime || 0)
            }
            onEnded={() => {
              setIsPlaying(false);
              setAudioProgress(0);
            }}
            onError={() => setAudioMissing(true)}
          />

          <div className="flex items-center justify-between border-b-[2px] border-[#111111] pb-2">
            <span className="font-archivo text-[10px] tracking-wider uppercase text-[#FF4D8D]">
              {CHIRO_CONFIG.voiceAndCake.voiceCardLabel}
            </span>
            <Volume2 className="h-4 w-4 text-[#111111]" />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlayAudio}
              aria-label={isPlaying ? 'Pause voice note' : 'Play voice note'}
              className="brutal-border flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center bg-[#FACC15] text-[#111111] brutal-shadow-sm transition hover:bg-[#111111] hover:text-[#FACC15] active:translate-y-[1px]"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" />
              )}
            </button>

            <div className="min-w-0 flex-1">
              <p className="truncate font-archivo text-xs text-[#111111]">
                {CHIRO_CONFIG.voiceAndCake.voiceTitle}
              </p>

              {/* Progress Bar */}
              <div className="mt-2 h-2.5 w-full overflow-hidden border-[1.5px] border-[#111111] bg-white">
                <div
                  className="h-full bg-[#FF4D8D] transition-all duration-150"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <div className="mt-1 flex items-center justify-between text-[10px] font-extrabold text-[#111111]/75">
                <span>{formatTime(audioProgress)}</span>
                <span>{formatTime(audioDuration)}</span>
              </div>
            </div>

            {/* Animated Equalizer Bars */}
            <div className="flex h-8 items-end gap-1" aria-hidden="true">
              {[0.5, 0.9, 0.65, 1, 0.55].map((h, i) => (
                <motion.span
                  key={i}
                  animate={
                    isPlaying
                      ? { scaleY: [0.35, h, 0.45, 1, 0.35] }
                      : { scaleY: 0.35 }
                  }
                  transition={
                    isPlaying
                      ? {
                          repeat: Infinity,
                          duration: 0.7 + i * 0.12,
                          ease: 'easeInOut',
                        }
                      : { duration: 0.2 }
                  }
                  style={{ originY: 1 }}
                  className="h-7 w-1.5 border border-[#111111] bg-[#2563EB]"
                />
              ))}
            </div>
          </div>

          {audioMissing && (
            <p className="mt-2.5 border-t border-[#111111]/20 pt-2 text-[10px] font-extrabold text-[#111111]/70">
              {CHIRO_CONFIG.voiceAndCake.voiceFallbackNote}
            </p>
          )}
        </div>

        {/* PART 2: Blowable "21" Birthday Cake */}
        <div className="brutal-border mt-6 bg-[#FFFBEB] p-5 text-center brutal-shadow">
          <h3 className="font-anton text-3xl leading-none text-[#111111]">
            {CHIRO_CONFIG.voiceAndCake.cakeTitle}
          </h3>
          <p className="mt-1.5 text-xs font-bold text-[#111111]/80">
            {CHIRO_CONFIG.voiceAndCake.cakeSubtitle}
          </p>

          {/* Pop-Art "21" Birthday Cake Illustration */}
          <div className="relative mx-auto mt-6 flex w-[230px] flex-col items-center">
            {/* Candles "2" and "1" */}
            <div className="relative z-10 -mb-2 flex items-end justify-center gap-6">
              {['2', '1'].map((digit, idx) => (
                <div key={digit} className="relative flex flex-col items-center">
                  {/* Flame OR Smoke Wisps */}
                  <div className="relative h-8 w-8 flex items-end justify-center">
                    <AnimatePresence mode="wait">
                      {candlesLit ? (
                        <motion.div
                          key="flame"
                          animate={{
                            scale: [1, 1.15, 0.95, 1.1, 1],
                            rotate: [-3, 4, -2, 3, 0],
                          }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{
                            repeat: Infinity,
                            duration: 0.7 + idx * 0.15,
                          }}
                          className="mb-0.5"
                        >
                          <svg width="20" height="26" viewBox="0 0 20 26" fill="none">
                            <path
                              d="M10 1 C10 1 18 10 18 16 C18 21 14.5 24.5 10 24.5 C5.5 24.5 2 21 2 16 C2 10 10 1 10 1 Z"
                              fill="#FACC15"
                              stroke="#111111"
                              strokeWidth="2"
                            />
                            <path
                              d="M10 9 C10 9 14 14 14 17.5 C14 20 12.2 22 10 22 C7.8 22 6 20 6 17.5 C6 14 10 9 10 9 Z"
                              fill="#FF4D4D"
                            />
                          </svg>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="smoke"
                          initial={{ opacity: 0.9, y: 0, scale: 0.6 }}
                          animate={{ opacity: 0, y: -28, scale: 1.4 }}
                          transition={{ duration: 1.4, ease: 'easeOut' }}
                          className="font-archivo text-xs text-[#6B7280]"
                        >
                          〰️
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Candle Numeral Body */}
                  <div className="brutal-border flex h-12 w-9 items-center justify-center bg-[#38BDF8] font-anton text-2xl text-[#111111] brutal-shadow-sm">
                    {digit}
                  </div>
                </div>
              ))}
            </div>

            {/* 2-Tier Pop-Art Cake SVG */}
            <svg
              width="210"
              height="120"
              viewBox="0 0 210 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[4px_4px_0px_#111111]"
            >
              {/* Top Tier */}
              <rect
                x="42"
                y="12"
                width="126"
                height="44"
                rx="8"
                fill="#FACC15"
                stroke="#111111"
                strokeWidth="2.5"
              />
              {/* Frosting Drip */}
              <path
                d="M42 20 Q58 34 74 20 Q90 36 105 20 Q120 34 136 20 Q152 34 168 20 L168 12 Q105 12 42 12 Z"
                fill="#FFFBEB"
                stroke="#111111"
                strokeWidth="2"
              />
              {/* Bottom Tier */}
              <rect
                x="20"
                y="54"
                width="170"
                height="54"
                rx="8"
                fill="#FF4D8D"
                stroke="#111111"
                strokeWidth="2.5"
              />
              {/* Bottom Frosting Drip */}
              <path
                d="M20 62 Q38 78 56 62 Q74 80 92 62 Q110 78 128 62 Q146 80 164 62 Q178 74 190 62 L190 54 L20 54 Z"
                fill="#FFFBEB"
                stroke="#111111"
                strokeWidth="2"
              />
              {/* Cake Plate */}
              <rect
                x="8"
                y="108"
                width="194"
                height="9"
                rx="4"
                fill="#111111"
              />
            </svg>
          </div>

          {/* Wish Message OR Blow Controls */}
          {!candlesLit ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="brutal-border mt-5 bg-[#FACC15] p-4 brutal-shadow-sm"
            >
              <p className="font-anton text-3xl text-[#111111]">
                {CHIRO_CONFIG.voiceAndCake.wishHeadline}
              </p>
              <p className="mt-1 text-xs font-extrabold text-[#111111]">
                {CHIRO_CONFIG.voiceAndCake.wishSubtext}
              </p>
              <button
                type="button"
                onClick={handleRelight}
                className="brutal-border mt-3 inline-flex cursor-pointer items-center gap-1.5 bg-[#FFFBEB] px-3.5 py-1.5 font-archivo text-[10px] uppercase text-[#111111] transition hover:bg-[#111111] hover:text-[#FACC15]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{CHIRO_CONFIG.voiceAndCake.relightLabel}</span>
              </button>
            </motion.div>
          ) : (
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleEnableMic}
                disabled={micListening}
                className={`brutal-border flex w-full cursor-pointer items-center justify-center gap-2 py-3 font-archivo text-xs uppercase brutal-shadow-sm transition active:translate-y-[1px] ${
                  micListening
                    ? 'bg-[#16A34A] text-[#FFFBEB]'
                    : 'bg-[#2563EB] text-[#FFFBEB] hover:bg-[#111111]'
                }`}
              >
                <Mic className="h-4 w-4" />
                <span>
                  {micListening
                    ? CHIRO_CONFIG.voiceAndCake.micListeningLabel
                    : CHIRO_CONFIG.voiceAndCake.micButtonLabel}
                </span>
              </button>

              <button
                type="button"
                onClick={blowOutCandles}
                className="brutal-border flex w-full cursor-pointer items-center justify-center gap-2 bg-[#FACC15] py-3 font-archivo text-xs uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#111111] hover:text-[#FACC15] active:translate-y-[1px]"
              >
                <Flame className="h-4 w-4" />
                <span>{CHIRO_CONFIG.voiceAndCake.tapBlowLabel}</span>
              </button>

              {micError && (
                <p className="text-[11px] font-extrabold text-[#B91C1C]">
                  {micError}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Next Section Link -> Champagne Bar */}
        <div className="mt-6 text-center">
          <a
            href="#champagne-bar"
            className="brutal-border inline-block bg-[#FACC15] px-4 py-1.5 font-archivo text-[11px] tracking-wider uppercase text-[#111111] brutal-shadow-sm transition hover:bg-[#FFFBEB]"
          >
            {CHIRO_CONFIG.voiceAndCake.scrollPrompt}
          </a>
        </div>
      </div>
    </section>
  );
};
